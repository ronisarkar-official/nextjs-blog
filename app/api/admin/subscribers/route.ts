import 'server-only';
import { NextRequest, NextResponse } from 'next/server';
import { requireAdminApi } from '@/lib/admin-auth';
import { client } from '@/sanity/lib/client';
import { writeClient } from '@/sanity/lib/write-client';
import { ADMIN_SUBSCRIBERS_QUERY } from '@/sanity/lib/queries';

export async function GET() {
	try {
		const { errorResponse } = await requireAdminApi();
		if (errorResponse) return errorResponse;

		const subscribers = await client
			.withConfig({ useCdn: false })
			.fetch(ADMIN_SUBSCRIBERS_QUERY);

		return NextResponse.json({ subscribers: subscribers ?? [] });
	} catch (error) {
		console.error('Error fetching subscribers:', error);
		return NextResponse.json(
			{ error: 'Failed to fetch subscribers' },
			{ status: 500 },
		);
	}
}

export async function PATCH(request: NextRequest) {
	try {
		const { errorResponse } = await requireAdminApi();
		if (errorResponse) return errorResponse;

		const { id, status } = await request.json();
		if (!id || (status !== 'subscribed' && status !== 'unsubscribed')) {
			return NextResponse.json(
				{ error: 'Valid subscriber id and status are required' },
				{ status: 400 },
			);
		}

		const updated = await writeClient.patch(id).set({ status }).commit();
		return NextResponse.json({ success: true, subscriber: updated });
	} catch (error) {
		console.error('Error updating subscriber:', error);
		return NextResponse.json(
			{ error: 'Failed to update subscriber' },
			{ status: 500 },
		);
	}
}

export async function DELETE(request: NextRequest) {
	try {
		const { errorResponse } = await requireAdminApi();
		if (errorResponse) return errorResponse;

		const { searchParams } = new URL(request.url);
		const id = searchParams.get('id');
		if (!id) {
			return NextResponse.json(
				{ error: 'Subscriber ID is required' },
				{ status: 400 },
			);
		}

		await writeClient.delete(id);
		return NextResponse.json({ success: true });
	} catch (error) {
		console.error('Error deleting subscriber:', error);
		return NextResponse.json(
			{ error: 'Failed to delete subscriber' },
			{ status: 500 },
		);
	}
}
