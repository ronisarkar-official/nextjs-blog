import 'server-only';
import { NextRequest, NextResponse } from 'next/server';
import { requireAdminApi } from '@/lib/admin-auth';
import { client } from '@/sanity/lib/client';
import { writeClient } from '@/sanity/lib/write-client';

export async function PATCH(
	request: NextRequest,
	{ params }: { params: Promise<{ id: string }> },
) {
	try {
		const { session, errorResponse } = await requireAdminApi();
		if (errorResponse) return errorResponse;

		const { id } = await params;
		if (!id) {
			return NextResponse.json({ error: 'User ID is required' }, { status: 400 });
		}

		const body = await request.json();
		const { role, banned } = body ?? {};

		if (id === session.id) {
			if (role && role !== 'admin') {
				return NextResponse.json(
					{ error: 'You cannot remove your own admin role' },
					{ status: 400 },
				);
			}
			if (banned === true) {
				return NextResponse.json(
					{ error: 'You cannot ban your own account' },
					{ status: 400 },
				);
			}
		}

		const existing = await client
			.withConfig({ useCdn: false })
			.fetch<{ _id: string } | null>(`*[_type == "author" && _id == $id][0]{ _id }`, {
				id,
			});

		if (!existing) {
			return NextResponse.json({ error: 'User not found' }, { status: 404 });
		}

		const patchData: Record<string, unknown> = {};
		if (role === 'admin' || role === 'author') {
			patchData.role = role;
		}
		if (typeof banned === 'boolean') {
			patchData.banned = banned;
		}

		if (Object.keys(patchData).length === 0) {
			return NextResponse.json(
				{ error: 'No valid fields provided for update' },
				{ status: 400 },
			);
		}

		const updated = await writeClient.patch(id).set(patchData).commit();
		return NextResponse.json({ success: true, user: updated });
	} catch (error) {
		console.error('Error updating user:', error);
		return NextResponse.json(
			{ error: 'Failed to update user' },
			{ status: 500 },
		);
	}
}
