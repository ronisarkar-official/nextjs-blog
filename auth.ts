import NextAuth from 'next-auth';
import GitHub from 'next-auth/providers/github';
import {
	AUTHOR_BY_GITHUB_ID_QUERY,
	AUTHOR_BY_ID_QUERY,
} from '@/sanity/lib/queries';
import { client } from '@/sanity/lib/client';
import { writeClient } from '@/sanity/lib/write-client';
import type { UserRole } from './next-auth';

function parseEnvList(value?: string): string[] {
	if (!value) return [];
	return value
		.split(',')
		.map((item) => item.trim().toLowerCase())
		.filter(Boolean);
}

function isBootstrapAdmin(
	githubId?: string | number | null,
	email?: string | null,
): boolean {
	const allowedIds = parseEnvList(process.env.ADMIN_GITHUB_IDS);
	const allowedEmails = parseEnvList(process.env.ADMIN_EMAILS);

	if (githubId != null && allowedIds.includes(String(githubId).toLowerCase())) {
		return true;
	}
	if (email && allowedEmails.includes(email.trim().toLowerCase())) {
		return true;
	}
	return false;
}

export const { handlers, auth, signIn, signOut } = NextAuth({
	providers: [
		GitHub({
			issuer: 'https://github.com/login/oauth',
		}),
	],
	callbacks: {
		async signIn({ user, profile }: any) {
			const { name, email, image } = user;
			const { id, login, bio } = profile ?? {};
			const existingUser = await client
				.withConfig({ useCdn: false })
				.fetch(AUTHOR_BY_GITHUB_ID_QUERY, {
					id,
				});

			if (existingUser?.banned) {
				return false;
			}

			const bootstrapAdmin = isBootstrapAdmin(id, email);

			if (!existingUser) {
				await writeClient.create({
					_type: 'author',
					id,
					name,
					username: login,
					email,
					image,
					bio: bio || '',
					role: bootstrapAdmin ? 'admin' : 'author',
					banned: false,
				});
			} else if (bootstrapAdmin && existingUser.role !== 'admin') {
				await writeClient
					.patch(existingUser._id)
					.set({ role: 'admin' })
					.commit();
			}

			return true;
		},
		async jwt({ token, account, profile, trigger }: any) {
			if (account && profile) {
				const user = await client
					.withConfig({ useCdn: false })
					.fetch(AUTHOR_BY_GITHUB_ID_QUERY, {
						id: profile?.id,
					});

				if (user) {
					token.id = user._id;
					token.name = user.name;
					token.email = user.email;
					token.picture = user.image;
					token.role = (user.role === 'admin' ? 'admin' : 'author') as UserRole;
				}
			} else if (trigger === 'update' && token.id) {
				const user = await client
					.withConfig({ useCdn: false })
					.fetch(AUTHOR_BY_ID_QUERY, {
						id: token.id,
					});
				if (user) {
					token.name = user.name;
					token.email = user.email;
					token.picture = user.image;
					token.role = (user.role === 'admin' ? 'admin' : 'author') as UserRole;
				}
			}

			return token;
		},
		async session({ session, token }: any) {
			const role: UserRole = token.role === 'admin' ? 'admin' : 'author';
			Object.assign(session, {
				id: token.id,
				role,
			});
			if (token.id && session.user) {
				session.user = {
					...session.user,
					id: token.id as string,
					role,
					name: (token.name as string) ?? session.user.name,
					email: (token.email as string) ?? session.user.email,
					image: (token.picture as string) ?? session.user.image,
				};
			}

			return session;
		},
	},
});
