import 'server-only';
import { NextResponse } from 'next/server';
import { requireAdminApi } from '@/lib/admin-auth';
import { client } from '@/sanity/lib/client';
import { ADMIN_COMMENTS_QUERY } from '@/sanity/lib/queries';

export async function GET() {
	try {
		const { errorResponse } = await requireAdminApi();
		if (errorResponse) return errorResponse;

		const comments = await client
			.withConfig({ useCdn: false })
			.fetch(ADMIN_COMMENTS_QUERY);

		return NextResponse.json({ comments: comments ?? [] });
	} catch (error) {
		console.error('Error fetching admin comments:', error);
		return NextResponse.json(
			{ error: 'Failed to fetch comments' },
			{ status: 500 },
		);
	}
}
