'use client';

import React, { useMemo, useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import toast from 'react-hot-toast';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Card } from '@/components/ui/card';
import { Edit2, ExternalLink, Search, Trash2 } from 'lucide-react';

export interface AdminPostItem {
	_id: string;
	title?: string;
	slug?: string;
	category?: string;
	views?: number;
	_createdAt?: string;
	commentCount?: number;
	author?: {
		_id?: string;
		name?: string;
		username?: string;
		image?: string;
	};
}

export default function AdminPostsTable({
	initialPosts,
}: {
	initialPosts: AdminPostItem[];
}) {
	const router = useRouter();
	const [posts, setPosts] = useState<AdminPostItem[]>(initialPosts);
	const [search, setSearch] = useState('');
	const [category, setCategory] = useState('all');
	const [deletingSlug, setDeletingSlug] = useState<string | null>(null);

	const categories = useMemo(() => {
		const set = new Set<string>();
		posts.forEach((p) => {
			if (p.category) set.add(p.category);
		});
		return Array.from(set).sort();
	}, [posts]);

	const filtered = useMemo(() => {
		const q = search.trim().toLowerCase();
		return posts.filter((p) => {
			if (category !== 'all' && p.category !== category) return false;
			if (!q) return true;
			return (
				(p.title ?? '').toLowerCase().includes(q) ||
				(p.slug ?? '').toLowerCase().includes(q) ||
				(p.author?.name ?? '').toLowerCase().includes(q)
			);
		});
	}, [posts, search, category]);

	const handleDelete = async (post: AdminPostItem) => {
		if (!post.slug) return;
		if (!confirm(`Delete "${post.title || post.slug}"? This cannot be undone.`)) {
			return;
		}
		try {
			setDeletingSlug(post.slug);
			const res = await fetch('/api/startups/delete', {
				method: 'DELETE',
				headers: { 'Content-Type': 'application/json' },
				body: JSON.stringify({ slug: post.slug }),
			});
			const data = await res.json();
			if (!res.ok) {
				throw new Error(data.error || 'Failed to delete post');
			}
			setPosts((prev) => prev.filter((item) => item._id !== post._id));
			toast.success('Post deleted');
			router.refresh();
		} catch (error) {
			toast.error(
				error instanceof Error ? error.message : 'Failed to delete post',
			);
		} finally {
			setDeletingSlug(null);
		}
	};

	return (
		<div className="space-y-4">
			<div className="flex flex-col sm:flex-row gap-3">
				<div className="relative flex-1">
					<Search className="h-4 w-4 absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
					<Input
						value={search}
						onChange={(e) => setSearch(e.target.value)}
						placeholder="Search by title, slug, or author..."
						className="pl-9"
					/>
				</div>
				<select
					value={category}
					onChange={(e) => setCategory(e.target.value)}
					aria-label="Filter by category"
					className="h-10 rounded-md border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 px-3 text-sm">
					<option value="all">All Categories</option>
					{categories.map((cat) => (
						<option key={cat} value={cat}>
							{cat}
						</option>
					))}
				</select>
			</div>

			<Card className="overflow-hidden border-slate-200 dark:border-slate-800">
				<div className="overflow-x-auto">
					<table className="w-full text-sm text-left">
						<thead className="bg-slate-50 dark:bg-slate-900/70 border-b border-slate-200 dark:border-slate-800 text-slate-600 dark:text-slate-400">
							<tr>
								<th className="py-3 px-4 font-medium">Title</th>
								<th className="py-3 px-4 font-medium">Author</th>
								<th className="py-3 px-4 font-medium">Category</th>
								<th className="py-3 px-4 font-medium">Views</th>
								<th className="py-3 px-4 font-medium">Comments</th>
								<th className="py-3 px-4 font-medium">Created</th>
								<th className="py-3 px-4 font-medium text-right">Actions</th>
							</tr>
						</thead>
						<tbody className="divide-y divide-slate-200 dark:divide-slate-800">
							{filtered.length === 0 ? (
								<tr>
									<td colSpan={7} className="py-8 text-center text-slate-500">
										No posts match your filter.
									</td>
								</tr>
							) : (
								filtered.map((post) => (
									<tr
										key={post._id}
										className="hover:bg-slate-50/70 dark:hover:bg-slate-900/40">
										<td className="py-3 px-4 max-w-xs">
											<div className="font-medium truncate">
												{post.title || 'Untitled'}
											</div>
											<div className="text-xs text-slate-500 truncate">
												/{post.slug || post._id}
											</div>
										</td>
										<td className="py-3 px-4 whitespace-nowrap">
											{post.author?.name || 'Unknown'}
										</td>
										<td className="py-3 px-4 whitespace-nowrap">
											{post.category ? (
												<Badge variant="secondary">{post.category}</Badge>
											) : (
												'—'
											)}
										</td>
										<td className="py-3 px-4 tabular-nums">
											{post.views ?? 0}
										</td>
										<td className="py-3 px-4 tabular-nums">
											{post.commentCount ?? 0}
										</td>
										<td className="py-3 px-4 whitespace-nowrap text-slate-500">
											{post._createdAt
												? new Date(post._createdAt).toLocaleDateString()
												: '—'}
										</td>
										<td className="py-3 px-4 text-right whitespace-nowrap">
											<div className="inline-flex items-center gap-1.5">
												{post.slug && (
													<>
														<Button asChild size="sm" variant="ghost">
															<Link
																href={`/startups/${encodeURIComponent(post.slug)}`}
																target="_blank"
																title="View post">
																<ExternalLink className="h-4 w-4" />
															</Link>
														</Button>
														<Button asChild size="sm" variant="outline">
															<Link
																href={`/startups/${encodeURIComponent(post.slug)}/edit`}
																title="Edit post">
																<Edit2 className="h-4 w-4" />
															</Link>
														</Button>
													</>
												)}
												<Button
													size="sm"
													variant="outline"
													disabled={deletingSlug === post.slug}
													onClick={() => handleDelete(post)}
													className="text-red-600 hover:text-red-700 hover:border-red-300"
													title="Delete post">
													<Trash2 className="h-4 w-4" />
												</Button>
											</div>
										</td>
									</tr>
								))
							)}
						</tbody>
					</table>
				</div>
			</Card>
		</div>
	);
}
