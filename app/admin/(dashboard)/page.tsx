import React from 'react';
import Link from 'next/link';
import { client } from '@/sanity/lib/client';
import { ADMIN_OVERVIEW_STATS_QUERY } from '@/sanity/lib/queries';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import {
	FileText,
	Eye,
	Users,
	MessageSquare,
	Mail,
	ArrowRightLeft,
	ArrowRight,
} from 'lucide-react';

export const dynamic = 'force-dynamic';

interface RecentPost {
	_id: string;
	title?: string;
	slug?: string;
	category?: string;
	views?: number;
	author?: { _id?: string; name?: string };
}

interface RecentComment {
	_id: string;
	content?: string;
	createdAt?: string;
	guestName?: string;
	user?: { _id?: string; name?: string };
}

export default async function AdminOverviewPage() {
	const stats = await client
		.withConfig({ useCdn: false })
		.fetch(ADMIN_OVERVIEW_STATS_QUERY);

	const kpis = [
		{
			label: 'Total Posts',
			value: stats?.totalPosts ?? 0,
			icon: FileText,
			href: '/admin/posts',
		},
		{
			label: 'Total Views',
			value: (stats?.totalViews ?? 0).toLocaleString(),
			icon: Eye,
			href: '/admin/posts',
		},
		{
			label: 'Authors',
			value: stats?.totalAuthors ?? 0,
			icon: Users,
			href: '/admin/users',
		},
		{
			label: 'Comments',
			value: stats?.totalComments ?? 0,
			icon: MessageSquare,
			href: '/admin/comments',
		},
		{
			label: 'Subscribers',
			value: stats?.totalSubscribers ?? 0,
			icon: Mail,
			href: '/admin/subscribers',
		},
		{
			label: 'Active Redirects',
			value: stats?.activeRedirects ?? 0,
			icon: ArrowRightLeft,
			href: '/admin/redirects',
		},
	];

	const recentPosts: RecentPost[] = Array.isArray(stats?.recentPosts)
		? stats.recentPosts
		: [];
	const recentComments: RecentComment[] = Array.isArray(stats?.recentComments)
		? stats.recentComments
		: [];

	return (
		<div className="space-y-8">
			<div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
				<div>
					<h1 className="text-2xl sm:text-3xl font-bold tracking-tight">
						Overview
					</h1>
					<p className="text-sm text-slate-500 dark:text-slate-400 mt-1">
						Site-wide metrics, recent content, and moderation activity.
					</p>
				</div>
				<div className="flex items-center gap-2">
					<Button asChild variant="outline" size="sm">
						<Link href="/admin/system">System & Cache</Link>
					</Button>
					<Button
						asChild
						size="sm"
						className="bg-indigo-600 hover:bg-indigo-700 text-white">
						<Link href="/startups/create">New Post</Link>
					</Button>
				</div>
			</div>

			{/* KPI Grid */}
			<div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
				{kpis.map((kpi) => {
					const Icon = kpi.icon;
					return (
						<Link key={kpi.label} href={kpi.href} className="group">
							<Card className="border-slate-200 dark:border-slate-800 hover:border-indigo-300 dark:hover:border-indigo-700 transition-colors">
								<CardHeader className="flex flex-row items-center justify-between pb-2">
									<CardTitle className="text-sm font-medium text-slate-500 dark:text-slate-400">
										{kpi.label}
									</CardTitle>
									<Icon className="h-4 w-4 text-slate-400 group-hover:text-indigo-600 transition-colors" />
								</CardHeader>
								<CardContent>
									<div className="text-2xl font-bold tabular-nums">
										{kpi.value}
									</div>
								</CardContent>
							</Card>
						</Link>
					);
				})}
			</div>

			{/* Recent Activity */}
			<div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
				<Card className="border-slate-200 dark:border-slate-800">
					<CardHeader className="flex flex-row items-center justify-between">
						<CardTitle className="text-base">Recent Posts</CardTitle>
						<Link
							href="/admin/posts"
							className="text-xs font-medium text-indigo-600 dark:text-indigo-400 hover:underline inline-flex items-center gap-1">
							View all <ArrowRight className="h-3 w-3" />
						</Link>
					</CardHeader>
					<CardContent className="space-y-3">
						{recentPosts.length === 0 ? (
							<p className="text-sm text-slate-500">No posts yet.</p>
						) : (
							recentPosts.map((post) => (
								<div
									key={post._id}
									className="flex items-center justify-between gap-3 py-2 border-b last:border-b-0 border-slate-100 dark:border-slate-800">
									<div className="min-w-0">
										<Link
											href={
												post.slug
													? `/startups/${encodeURIComponent(post.slug)}`
													: '/admin/posts'
											}
											className="text-sm font-medium hover:text-indigo-600 truncate block">
											{post.title || 'Untitled'}
										</Link>
										<p className="text-xs text-slate-500 truncate">
											by {post.author?.name || 'Unknown'} •{' '}
											{post.category || 'Uncategorized'}
										</p>
									</div>
									<span className="text-xs text-slate-500 tabular-nums shrink-0">
										{post.views ?? 0} views
									</span>
								</div>
							))
						)}
					</CardContent>
				</Card>

				<Card className="border-slate-200 dark:border-slate-800">
					<CardHeader className="flex flex-row items-center justify-between">
						<CardTitle className="text-base">Recent Comments</CardTitle>
						<Link
							href="/admin/comments"
							className="text-xs font-medium text-indigo-600 dark:text-indigo-400 hover:underline inline-flex items-center gap-1">
							Moderate <ArrowRight className="h-3 w-3" />
						</Link>
					</CardHeader>
					<CardContent className="space-y-3">
						{recentComments.length === 0 ? (
							<p className="text-sm text-slate-500">No comments yet.</p>
						) : (
							recentComments.map((comment) => (
								<div
									key={comment._id}
									className="py-2 border-b last:border-b-0 border-slate-100 dark:border-slate-800">
									<div className="flex items-center justify-between text-xs text-slate-500 mb-1">
										<span className="font-medium text-slate-700 dark:text-slate-300">
											{comment.user?.name || comment.guestName || 'Guest'}
										</span>
										<span>
											{comment.createdAt
												? new Date(comment.createdAt).toLocaleDateString()
												: ''}
										</span>
									</div>
									<p className="text-sm text-slate-600 dark:text-slate-400 line-clamp-2">
										{comment.content}
									</p>
								</div>
							))
						)}
					</CardContent>
				</Card>
			</div>
		</div>
	);
}
