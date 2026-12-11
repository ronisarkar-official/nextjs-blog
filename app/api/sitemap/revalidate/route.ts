// app/api/sitemap/revalidate/route.ts
import { NextRequest, NextResponse } from 'next/server';
import { revalidatePath } from 'next/cache';
import { getAdminSession } from '@/lib/admin-auth';

export async function POST(request: NextRequest) {
	try {
		const authHeader = request.headers.get('authorization');
		const expectedToken = process.env.SITEMAP_REVALIDATE_TOKEN;
		const hasValidToken =
			Boolean(expectedToken) && authHeader === `Bearer ${expectedToken}`;

		if (!hasValidToken) {
			const { session, isAdmin } = await getAdminSession();
			if (!session?.id) {
				return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
			}
			if (!isAdmin) {
				return NextResponse.json({ error: 'Forbidden' }, { status: 403 });
			}
		}

		// Revalidate the sitemap
		revalidatePath('/sitemap.xml');

		// Also revalidate the main pages that might be affected
		revalidatePath('/');
		revalidatePath('/feed');
		revalidatePath('/startups');
		revalidatePath('/rss.xml');

		console.log('Sitemap revalidated successfully');

		return NextResponse.json({
			success: true,
			message: 'Sitemap revalidated',
			timestamp: new Date().toISOString(),
		});
	} catch (error) {
		console.error('Sitemap revalidation failed:', error);
		return NextResponse.json({ error: 'Revalidation failed' }, { status: 500 });
	}
}

// Allow GET for testing
export async function GET() {
	return NextResponse.json({
		message: 'Sitemap revalidation endpoint is active',
		endpoint: '/api/sitemap/revalidate',
		method: 'POST',
	});
}
