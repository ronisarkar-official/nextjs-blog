import { NextResponse } from 'next/server';
import { revalidatePath, revalidateTag } from 'next/cache';
import { requireAdminApi } from '@/lib/admin-auth';

/**
 * Force revalidation of redirects (Admin only)
 */
export async function POST() {
	try {
		const { errorResponse } = await requireAdminApi();
		if (errorResponse) return errorResponse;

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
