'use client';

import React, { useState } from 'react';
import toast from 'react-hot-toast';
import { Button } from '@/components/ui/button';
import {
	Card,
	CardContent,
	CardDescription,
	CardHeader,
	CardTitle,
} from '@/components/ui/card';
import { RefreshCw, Rss, Map, ArrowRightLeft } from 'lucide-react';

interface RevalidateAction {
	id: string;
	title: string;
	description: string;
	endpoint: string;
	icon: React.ComponentType<{ className?: string }>;
}

const actions: RevalidateAction[] = [
	{
		id: 'sitemap',
		title: 'Revalidate Sitemap',
		description: 'Purge /sitemap.xml and core listing pages cache.',
		endpoint: '/api/sitemap/revalidate',
		icon: Map,
	},
	{
		id: 'rss',
		title: 'Revalidate RSS Feed',
		description: 'Purge /rss.xml and feed routes cache.',
		endpoint: '/api/rss/revalidate',
		icon: Rss,
	},
	{
		id: 'redirects',
		title: 'Revalidate Redirects',
		description: 'Clear edge/middleware redirect tag cache immediately.',
		endpoint: '/api/redirects/revalidate',
		icon: ArrowRightLeft,
	},
];

export default function AdminSystemTools() {
	const [loadingId, setLoadingId] = useState<string | null>(null);

	const runRevalidate = async (action: RevalidateAction) => {
		try {
			setLoadingId(action.id);
			const res = await fetch(action.endpoint, { method: 'POST' });
			const data = await res.json();
			if (!res.ok) {
				throw new Error(data.error || 'Revalidation failed');
			}
			toast.success(data.message || `${action.title} complete`);
		} catch (error) {
			toast.error(
				error instanceof Error ? error.message : 'Revalidation failed',
			);
		} finally {
			setLoadingId(null);
		}
	};

	return (
		<div className="grid grid-cols-1 md:grid-cols-3 gap-4">
			{actions.map((action) => {
				const Icon = action.icon;
				const isLoading = loadingId === action.id;
				return (
					<Card key={action.id} className="border-slate-200 dark:border-slate-800">
						<CardHeader>
							<div className="w-10 h-10 rounded-lg bg-indigo-50 dark:bg-indigo-950/60 text-indigo-600 dark:text-indigo-400 flex items-center justify-center mb-2">
								<Icon className="h-5 w-5" />
							</div>
							<CardTitle className="text-base">{action.title}</CardTitle>
							<CardDescription>{action.description}</CardDescription>
						</CardHeader>
						<CardContent>
							<Button
								onClick={() => runRevalidate(action)}
								disabled={isLoading}
								className="w-full bg-indigo-600 hover:bg-indigo-700 text-white">
								<RefreshCw
									className={`h-4 w-4 mr-2 ${isLoading ? 'animate-spin' : ''}`}
								/>
								{isLoading ? 'Revalidating...' : 'Run Now'}
							</Button>
						</CardContent>
					</Card>
				);
			})}
		</div>
	);
}
