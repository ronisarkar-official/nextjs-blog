import { NextRequest, NextResponse } from 'next/server';
import { requireAdminApi } from '@/lib/admin-auth';
import { writeClient } from '@/sanity/lib/write-client';
import { client } from '@/sanity/lib/client';

const PROTECTED_PREFIXES = ['/admin', '/api', '/studio', '/_next'];

// PUT - Update a global redirect (Admin only)
export async function PUT(
	request: NextRequest,
	{ params }: { params: Promise<{ id: string }> },
) {
	try {
		const { errorResponse } = await requireAdminApi();
		if (errorResponse) return errorResponse;

		const { id } = await params;
		const body = await request.json();
		const { source, destination, permanent, active } = body ?? {};

		if (!source?.trim() || !destination?.trim()) {
			return NextResponse.json(
				{ error: 'Source and destination URLs are required' },
				{ status: 400 },
			);
		}

		const normalizedSource = source.trim();
		const normalizedDest = destination.trim();

		if (!normalizedSource.startsWith('/')) {
			return NextResponse.json(
				{ error: 'Source URL must start with /' },
				{ status: 400 },
			);
		}

		if (normalizedSource.includes('://')) {
			return NextResponse.json(
				{ error: 'Source URL should be a path only (no http:// or https://)' },
				{ status: 400 },
			);
		}

		if (
			PROTECTED_PREFIXES.some(
				(prefix) =>
					normalizedSource === prefix || normalizedSource.startsWith(`${prefix}/`),
			)
		) {
			return NextResponse.json(
				{ error: `Cannot create a redirect for protected path ${normalizedSource}` },
				{ status: 400 },
			);
		}

		if (normalizedSource === normalizedDest) {
			return NextResponse.json(
				{ error: 'Source and destination URLs cannot be identical' },
				{ status: 400 },
			);
		}

		const redirect = await client
			.withConfig({ useCdn: false })
			.fetch(`*[_type == "redirect" && _id == $redirectId][0]{ _id }`, {
				redirectId: id,
			});

		if (!redirect) {
			return NextResponse.json(
				{ error: 'Redirect not found' },
				{ status: 404 },
			);
		}

		const existingRedirect = await client
			.withConfig({ useCdn: false })
			.fetch(
				`*[_type == "redirect" && source == $source && _id != $redirectId][0]`,
				{
					source: normalizedSource,
					redirectId: id,
				},
			);

		if (existingRedirect) {
			return NextResponse.json(
				{ error: 'A redirect for this source URL already exists' },
				{ status: 400 },
			);
		}

		const updatedRedirect = await writeClient
			.patch(id)
			.set({
				source: normalizedSource,
				destination: normalizedDest,
				permanent: permanent !== false,
				active: active !== false,
			})
			.commit();

		return NextResponse.json({
			success: true,
			redirect: updatedRedirect,
		});
	} catch (error) {
		console.error('Error updating redirect:', error);
		return NextResponse.json(
			{ error: 'Failed to update redirect' },
			{ status: 500 },
		);
	}
}
