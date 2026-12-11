import React from 'react';
import { client } from '@/sanity/lib/client';
import { ADMIN_COMMENTS_QUERY } from '@/sanity/lib/queries';
import AdminCommentsTable from '@/components/admin/AdminCommentsTable';

export const dynamic = 'force-dynamic';

export default async function AdminCommentsPage() {
	const comments = await client
		.withConfig({ useCdn: false })
		.fetch(ADMIN_COMMENTS_QUERY);

	return (
		<div className="space-y-6">
			<div>
				<h1 className="text-2xl font-bold tracking-tight">Comments</h1>
				<p className="text-sm text-slate-500 dark:text-slate-400 mt-1">
					Review and remove comments across all articles.
				</p>
			</div>

			<AdminCommentsTable
				initialComments={Array.isArray(comments) ? comments : []}
			/>
		</div>
	);
}
