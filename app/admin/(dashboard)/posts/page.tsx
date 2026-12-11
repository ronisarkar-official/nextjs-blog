import React from 'react';
import Link from 'next/link';
import { client } from '@/sanity/lib/client';
import { ADMIN_STARTUPS_QUERY } from '@/sanity/lib/queries';
import AdminPostsTable from '@/components/admin/AdminPostsTable';
import { Button } from '@/components/ui/button';
import { Plus } from 'lucide-react';

export const dynamic = 'force-dynamic';

export default async function AdminPostsPage() {
	const posts = await client
		.withConfig({ useCdn: false })
		.fetch(ADMIN_STARTUPS_QUERY);

	return (
		<div className="space-y-6">
			<div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
				<div>
					<h1 className="text-2xl font-bold tracking-tight">Posts</h1>
					<p className="text-sm text-slate-500 dark:text-slate-400 mt-1">
						Manage, edit, and moderate all published articles across the site.
					</p>
				</div>
				<Button
					asChild
					className="bg-indigo-600 hover:bg-indigo-700 text-white">
					<Link href="/startups/create">
						<Plus className="h-4 w-4 mr-2" />
						Create Post
					</Link>
				</Button>
			</div>

			<AdminPostsTable initialPosts={Array.isArray(posts) ? posts : []} />
		</div>
	);
}
