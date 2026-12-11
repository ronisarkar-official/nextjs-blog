import 'server-only';
import { redirect } from 'next/navigation';
import { NextResponse } from 'next/server';
import { auth } from '@/auth';
import { client } from '@/sanity/lib/client';
import { AUTHOR_BY_ID_QUERY } from '@/sanity/lib/queries';
import type { Session } from 'next-auth';

export interface AdminAuthResult {
	session: Session | null;
	isAdmin: boolean;
}

/**
 * Checks the current session and verifies admin status against Sanity
 * so role revocations or bans take effect immediately.
 */
export async function getAdminSession(): Promise<AdminAuthResult> {
	const session = await auth();
	if (!session?.id) {
		return { session: null, isAdmin: false };
	}

	// Fast-path check on session role, then verify live record in Sanity
	const author = await client
		.withConfig({ useCdn: false })
		.fetch<{ _id: string; role?: string; banned?: boolean } | null>(
			AUTHOR_BY_ID_QUERY,
			{ id: session.id },
		);

	const isAdmin = Boolean(author) && !author?.banned && author?.role === 'admin';

	return {
		session,
		isAdmin,
	};
}

/**
 * Server Component / Server Action guard.
 * Redirects unauthenticated users to /admin/login and non-admins to /admin/unauthorized.
 */
export async function requireAdmin(): Promise<Session> {
	const { session, isAdmin } = await getAdminSession();

	if (!session?.id) {
		redirect('/admin/login');
	}

	if (!isAdmin) {
		redirect('/admin/unauthorized');
	}

	return session;
}

/**
 * API Route Handler guard.
 * Returns either the authenticated admin session or a 401/403 NextResponse.
 */
export async function requireAdminApi(): Promise<
	| { session: Session; errorResponse: null }
	| { session: null; errorResponse: NextResponse }
> {
	const { session, isAdmin } = await getAdminSession();

	if (!session?.id) {
		return {
			session: null,
			errorResponse: NextResponse.json({ error: 'Unauthorized' }, { status: 401 }),
		};
	}

	if (!isAdmin) {
		return {
			session: null,
			errorResponse: NextResponse.json(
				{ error: 'Forbidden: Admin access required' },
				{ status: 403 },
			),
		};
	}

	return { session, errorResponse: null };
}
