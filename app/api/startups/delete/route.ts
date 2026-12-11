// app/api/startups/delete/route.ts
import 'server-only';
import { NextResponse } from 'next/server';
import { revalidatePath } from 'next/cache';
import { auth } from '@/auth';
import { getAdminSession } from '@/lib/admin-auth';
import { client as readClient } from '@/sanity/lib/client'; // read-only client
import { writeClient } from '@/sanity/lib/write-client'; // server-side write client

export async function DELETE(req: Request) {
	try {
		const session = await auth();
		if (!session?.id) {
			return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
		}

		const body = await req.json();
		const slug = body?.slug;
		if (!slug || typeof slug !== 'string') {
			return NextResponse.json(
				{ error: 'Missing or invalid slug' },
				{ status: 400 },
			);
		}

		// find the _id and author reference by slug
		const doc: { _id: string; authorId?: string } | null = await readClient
			.withConfig({ useCdn: false })
			.fetch(
				`*[_type == "startup" && slug.current == $slug][0]{ _id, "authorId": author._ref }`,
				{ slug },
			);

		if (!doc?._id) {
			return NextResponse.json(
				{ error: `No startup found for slug "${slug}"` },
				{ status: 404 },
			);
		}

		const { isAdmin } = await getAdminSession();
		if (doc.authorId !== session.id && !isAdmin) {
			return NextResponse.json({ error: 'Forbidden' }, { status: 403 });
		}

		// delete document by id
		await writeClient.delete(doc._id);

		revalidatePath('/');
		revalidatePath('/sitemap.xml');
		revalidatePath('/rss.xml');
		revalidatePath(`/startups/${slug}`);

		return NextResponse.json({ ok: true, deletedId: doc._id }, { status: 200 });
	} catch (err: any) {
		console.error('Delete startup error:', err);
		return NextResponse.json(
			{ error: err?.message ?? 'Internal server error' },
			{ status: 500 },
		);
	}
}
