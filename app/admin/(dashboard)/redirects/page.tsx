import React from 'react';
import RedirectManager from '@/components/RedirectManager';

export const dynamic = 'force-dynamic';

export default function AdminRedirectsPage() {
	return (
		<div className="space-y-6">
			<div>
				<h1 className="text-2xl font-bold tracking-tight">URL Redirects</h1>
				<p className="text-sm text-slate-500 dark:text-slate-400 mt-1">
					Manage global 301/302 redirects enforced at the edge middleware.
				</p>
			</div>

			<RedirectManager />
		</div>
	);
}
