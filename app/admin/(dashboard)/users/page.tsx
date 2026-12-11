import React from 'react';
import { requireAdmin } from '@/lib/admin-auth';
import { client } from '@/sanity/lib/client';
import { ADMIN_AUTHORS_QUERY } from '@/sanity/lib/queries';
import AdminUsersTable from '@/components/admin/AdminUsersTable';

export const dynamic = 'force-dynamic';

export default async function AdminUsersPage() {
	const session = await requireAdmin();
	const users = await client
		.withConfig({ useCdn: false })
		.fetch(ADMIN_AUTHORS_QUERY);

	return (
		<div className="space-y-6">
			<div>
				<h1 className="text-2xl font-bold tracking-tight">Users & Roles</h1>
				<p className="text-sm text-slate-500 dark:text-slate-400 mt-1">
					Promote authors to administrators or suspend accounts.
				</p>
			</div>

			<AdminUsersTable
				initialUsers={Array.isArray(users) ? users : []}
				currentUserId={session.id}
			/>
		</div>
	);
}
