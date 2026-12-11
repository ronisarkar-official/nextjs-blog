import type { DefaultSession } from 'next-auth';
import type { JWT as DefaultJWT } from 'next-auth/jwt';

export type UserRole = 'admin' | 'author';

declare module 'next-auth' {
	interface Session {
		id: string;
		role: UserRole;
		user: {
			id?: string;
			role?: UserRole;
		} & DefaultSession['user'];
	}
}

declare module 'next-auth/jwt' {
	interface JWT extends DefaultJWT {
		id?: string;
		role?: UserRole;
	}
}
