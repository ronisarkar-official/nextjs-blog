import { NextResponse } from 'next/server';
import { revalidatePath, revalidateTag } from 'next/cache';
import { auth } from '@/auth';

/**
 * Force revalidation of redirects
 * This endpoint can be called after creating/updating/deleting redirects
 * to ensure the middleware picks up the changes immediately
 */
export async function POST() {
	try {
		const session = await auth();
		if (!session?.id) {
			return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
		}

		revalidateTag('redirects', 'max');
		revalidatePath('/', 'layout');

		return NextResponse.json({
			success: true,
			message: 'Redirect cache cleared successfully',
		});
	} catch (error) {
		console.error('Error revalidating redirects:', error);
		return NextResponse.json(
			{ error: 'Failed to clear redirect cache' },
			{ status: 500 },
		);
	}
}
