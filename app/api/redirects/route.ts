import { NextRequest, NextResponse } from 'next/server';
import { requireAdminApi } from '@/lib/admin-auth';
import { writeClient } from '@/sanity/lib/write-client';
import { client } from '@/sanity/lib/client';

const PROTECTED_PREFIXES = ['/admin', '/api', '/studio', '/_next'];

function validateRedirectFields(source: string, destination: string): string | null {
	const trimmedSource = source?.trim();
	const trimmedDest = destination?.trim();

	if (!trimmedSource || !trimmedDest) {
		return 'Source and destination URLs are required';
	}
	if (!trimmedSource.startsWith('/')) {
		return 'Source URL must start with /';
	}
	if (trimmedSource.includes('://')) {
		return 'Source URL should be a path only (no http:// or https://)';
	}
	if (PROTECTED_PREFIXES.some((prefix) => trimmedSource === prefix || trimmedSource.startsWith(`${prefix}/`))) {
		return `Cannot create a redirect for protected path ${trimmedSource}`;
	}
	if (trimmedSource === trimmedDest) {
		return 'Source and destination URLs cannot be identical';
	}
	return null;
}

// GET all global redirects (Admin only)
export async function GET() {
	try {
		const { errorResponse } = await requireAdminApi();
		if (errorResponse) return errorResponse;

		const redirects = await client
			.withConfig({ useCdn: false })
			.fetch(`*[_type == "redirect"] | order(createdAt desc)`);

		return NextResponse.json({ redirects });
	} catch (error) {
		console.error('Error fetching redirects:', error);
		return NextResponse.json(
			{ error: 'Failed to fetch redirects' },
			{ status: 500 },
		);
	}
}

// POST - Create a new global redirect (Admin only)
export async function POST(request: NextRequest) {
	try {
		const { session, errorResponse } = await requireAdminApi();
		if (errorResponse) return errorResponse;

		const body = await request.json();
		const { source, destination, permanent, active } = body ?? {};

		const validationError = validateRedirectFields(source, destination);
		if (validationError) {
			return NextResponse.json({ error: validationError }, { status: 400 });
		}

		const normalizedSource = source.trim();
		const normalizedDest = destination.trim();

		// Check if source already exists globally
		const existingRedirect = await client
			.withConfig({ useCdn: false })
			.fetch(`*[_type == "redirect" && source == $source][0]`, {
				source: normalizedSource,
			});

		if (existingRedirect) {
			return NextResponse.json(
				{ error: 'A redirect for this source URL already exists' },
				{ status: 400 },
			);
		}

		const newRedirect = await writeClient.create({
			_type: 'redirect',
			source: normalizedSource,
			destination: normalizedDest,
			permanent: permanent !== false,
			active: active !== false,
			authorId: session.id,
			createdAt: new Date().toISOString(),
		});

		return NextResponse.json({
			success: true,
			redirect: newRedirect,
		});
	} catch (error) {
		console.error('Error creating redirect:', error);
		return NextResponse.json(
			{ error: 'Failed to create redirect' },
			{ status: 500 },
		);
	}
}

// DELETE - Delete a redirect (Admin only)
export async function DELETE(request: NextRequest) {
	try {
		const { errorResponse } = await requireAdminApi();
		if (errorResponse) return errorResponse;

		const { searchParams } = new URL(request.url);
		const redirectId = searchParams.get('id');

		if (!redirectId) {
			return NextResponse.json(
				{ error: 'Redirect ID is required' },
				{ status: 400 },
			);
		}

		const redirect = await client
			.withConfig({ useCdn: false })
			.fetch(`*[_type == "redirect" && _id == $redirectId][0]{ _id }`, {
				redirectId,
			});

		if (!redirect) {
			return NextResponse.json(
				{ error: 'Redirect not found' },
				{ status: 404 },
			);
		}

		await writeClient.delete(redirectId);

		return NextResponse.json({
			success: true,
			message: 'Redirect deleted successfully',
		});
	} catch (error) {
		console.error('Error deleting redirect:', error);
		return NextResponse.json(
			{ error: 'Failed to delete redirect' },
			{ status: 500 },
		);
	}
}
