import React from 'react';
import AdminSystemTools from '@/components/admin/AdminSystemTools';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';

export const dynamic = 'force-dynamic';

export default function AdminSystemPage() {
	const envChecks = [
		{
			label: 'Sanity Write Token',
			configured: Boolean(process.env.SANITY_WRITE_TOKEN),
		},
		{
			label: 'Sanity Webhook Secret',
			configured: Boolean(process.env.SANITY_WEBHOOK_SECRET),
		},
		{
			label: 'Resend Newsletter API',
			configured: Boolean(process.env.RESEND_API_KEY && process.env.RESEND_FROM_EMAIL),
		},
		{
			label: 'Admin Bootstrap Config',
			configured: Boolean(
				process.env.ADMIN_GITHUB_IDS || process.env.ADMIN_EMAILS,
			),
		},
	];

	return (
		<div className="space-y-8">
			<div>
				<h1 className="text-2xl font-bold tracking-tight">System & Cache</h1>
				<p className="text-sm text-slate-500 dark:text-slate-400 mt-1">
					Trigger on-demand cache revalidation and inspect server configuration.
				</p>
			</div>

			<AdminSystemTools />

			<Card className="border-slate-200 dark:border-slate-800">
				<CardHeader>
					<CardTitle className="text-base">Environment Health</CardTitle>
				</CardHeader>
				<CardContent className="grid grid-cols-1 sm:grid-cols-2 gap-3">
					{envChecks.map((item) => (
						<div
							key={item.label}
							className="flex items-center justify-between p-3 rounded-lg bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-800">
							<span className="text-sm font-medium">{item.label}</span>
							<Badge
								className={
									item.configured
										? 'bg-emerald-100 text-emerald-800 dark:bg-emerald-950 dark:text-emerald-300'
										: 'bg-amber-100 text-amber-800 dark:bg-amber-950 dark:text-amber-300'
								}>
								{item.configured ? 'Configured' : 'Missing'}
							</Badge>
						</div>
					))}
				</CardContent>
			</Card>
		</div>
	);
}
