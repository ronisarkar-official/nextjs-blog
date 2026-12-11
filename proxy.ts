import { NextResponse } from 'next/server';
import type { NextRequest } from 'next/server';
import { client } from '@/sanity/lib/client';

async function getRedirects(): Promise<
	Array<{
		source: string;
		destination: string;
		permanent: boolean;
		active: boolean;
	}>
> {
	try {
		const redirects = await client.withConfig({ useCdn: false }).fetch(
			`*[_type == "redirect" && active == true] {
				source,
				destination,
				permanent,
				active
			}`,
			{},
			{ next: { revalidate: 30, tags: ['redirects'] } },
		);

		return redirects || [];
	} catch (error) {
		console.error('Error fetching redirects:', error);
		return [];
	}
}

export async function proxy(request: NextRequest) {
	const { pathname } = request.nextUrl;

	// Skip middleware for static files, API routes, admin, studio, and Next.js internals
	if (
		pathname.startsWith('/_next') ||
		pathname.startsWith('/api') ||
		pathname.startsWith('/admin') ||
		pathname.startsWith('/static') ||
		pathname.startsWith('/studio') ||
		pathname.includes('.') // Skip files with extensions (images, fonts, etc.)
	) {
		return NextResponse.next();
	}

	try {
		// Normalize trailing slash (except root '/')
		const normalizedPath =
			pathname.length > 1 && pathname.endsWith('/')
				? pathname.slice(0, -1)
				: pathname;

		// Get active redirects
		const redirects = await getRedirects();

		// Find matching redirect
		const matchingRedirect = redirects?.find((redirect) => {
			const normalizedSource =
				redirect.source.length > 1 && redirect.source.endsWith('/')
					? redirect.source.slice(0, -1)
					: redirect.source;
			return normalizedSource === normalizedPath;
		});

		if (matchingRedirect) {
			const { destination, permanent } = matchingRedirect;

			// Prevent self-redirect loops
			if (destination === pathname || destination === normalizedPath) {
				return NextResponse.next();
			}

			// Check if destination is an external URL
			if (destination.startsWith('http://') || destination.startsWith('https://')) {
				return NextResponse.redirect(destination, permanent ? 301 : 302);
			}

			// Internal redirect
			const url = request.nextUrl.clone();
			url.pathname = destination.startsWith('/') ? destination : `/${destination}`;

			return NextResponse.redirect(url, permanent ? 301 : 302);
		}
	} catch (error) {
		console.error('Middleware error:', error);
		// Continue to next middleware/route on error
	}

	return NextResponse.next();
}

export const config = {
	matcher: [
		/*
		 * Match all request paths except for the ones starting with:
		 * - api (API routes)
		 * - _next/static (static files)
		 * - _next/image (image optimization files)
		 * - favicon.ico (favicon file)
		 * - public folder files
		 */
		'/((?!api|_next/static|_next/image|favicon.ico|.*\\..*|studio|admin).*)',
	],
};
