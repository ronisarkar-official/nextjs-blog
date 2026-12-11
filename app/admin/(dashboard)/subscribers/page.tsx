import React from 'react';
import { client } from '@/sanity/lib/client';
import { ADMIN_SUBSCRIBERS_QUERY } from '@/sanity/lib/queries';
import AdminSubscribersTable from '@/components/admin/AdminSubscribersTable';

export const dynamic = 'force-dynamic';

export default async function AdminSubscribersPage() {
	const subscribers = await client
		.withConfig({ useCdn: false })
		.fetch(ADMIN_SUBSCRIBERS_QUERY);

	return (
		<div className="space-y-6">
			<div>
				<h1 className="text-2xl font-bold tracking-tight">Subscribers</h1>
				<p className="text-sm text-slate-500 dark:text-slate-400 mt-1">
					Manage newsletter subscribers and export mailing lists.
				</p>
			</div>

			<AdminSubscribersTable
				initialSubscribers={Array.isArray(subscribers) ? subscribers : []}
			/>
		</div>
	);
}
