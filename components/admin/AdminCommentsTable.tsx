'use client';

import React, { useMemo, useState } from 'react';
import Link from 'next/link';
import toast from 'react-hot-toast';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { ExternalLink, Search, Trash2 } from 'lucide-react';

export interface AdminCommentItem {
	_id: string;
	content?: string;
	createdAt?: string;
	guestName?: string;
	user?: {
		_id?: string;
		name?: string;
		username?: string;
	};
	startup?: {
		_id?: string;
		title?: string;
		slug?: string;
	};
}

export default function AdminCommentsTable({
	initialComments,
}: {
	initialComments: AdminCommentItem[];
}) {
	const [comments, setComments] = useState<AdminCommentItem[]>(initialComments);
	const [search, setSearch] = useState('');
	const [deletingId, setDeletingId] = useState<string | null>(null);

	const filtered = useMemo(() => {
		const q = search.trim().toLowerCase();
		if (!q) return comments;
		return comments.filter(
			(c) =>
				(c.content ?? '').toLowerCase().includes(q) ||
				(c.user?.name ?? c.guestName ?? '').toLowerCase().includes(q) ||
				(c.startup?.title ?? '').toLowerCase().includes(q),
		);
	}, [comments, search]);

	const handleDelete = async (comment: AdminCommentItem) => {
		if (!confirm('Delete this comment?')) return;
		const slug = comment.startup?.slug || 'post';
		try {
			setDeletingId(comment._id);
			const res = await fetch(
				`/api/startups/${encodeURIComponent(slug)}/comments/${encodeURIComponent(comment._id)}`,
				{ method: 'DELETE' },
			);
			const data = await res.json();
			if (!res.ok) {
				throw new Error(data.error || 'Failed to delete comment');
			}
			setComments((prev) => prev.filter((c) => c._id !== comment._id));
			toast.success('Comment deleted');
		} catch (error) {
			toast.error(
				error instanceof Error ? error.message : 'Failed to delete comment',
			);
		} finally {
			setDeletingId(null);
		}
	};

	return (
		<div className="space-y-4">
			<div className="relative max-w-md">
				<Search className="h-4 w-4 absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
				<Input
					value={search}
					onChange={(e) => setSearch(e.target.value)}
					placeholder="Search comments, authors, or posts..."
					className="pl-9"
				/>
			</div>

			<Card className="overflow-hidden border-slate-200 dark:border-slate-800">
				<div className="overflow-x-auto">
					<table className="w-full text-sm text-left">
						<thead className="bg-slate-50 dark:bg-slate-900/70 border-b border-slate-200 dark:border-slate-800 text-slate-600 dark:text-slate-400">
							<tr>
								<th className="py-3 px-4 font-medium">Author</th>
								<th className="py-3 px-4 font-medium">Comment</th>
								<th className="py-3 px-4 font-medium">Post</th>
								<th className="py-3 px-4 font-medium">Date</th>
								<th className="py-3 px-4 font-medium text-right">Actions</th>
							</tr>
						</thead>
						<tbody className="divide-y divide-slate-200 dark:divide-slate-800">
							{filtered.length === 0 ? (
								<tr>
									<td colSpan={5} className="py-8 text-center text-slate-500">
										No comments found.
									</td>
								</tr>
							) : (
								filtered.map((comment) => (
									<tr
										key={comment._id}
										className="hover:bg-slate-50/70 dark:hover:bg-slate-900/40">
										<td className="py-3 px-4 whitespace-nowrap font-medium">
											{comment.user?.name || comment.guestName || 'Guest'}
										</td>
										<td className="py-3 px-4 max-w-md">
											<p className="line-clamp-2 text-slate-700 dark:text-slate-300">
												{comment.content || ''}
											</p>
										</td>
										<td className="py-3 px-4 max-w-xs truncate">
											{comment.startup?.slug ? (
												<Link
													href={`/startups/${encodeURIComponent(comment.startup.slug)}`}
													target="_blank"
													className="text-indigo-600 dark:text-indigo-400 hover:underline inline-flex items-center gap-1">
													<span className="truncate">
														{comment.startup.title || comment.startup.slug}
													</span>
													<ExternalLink className="h-3 w-3 shrink-0" />
												</Link>
											) : (
												'—'
											)}
										</td>
										<td className="py-3 px-4 whitespace-nowrap text-slate-500">
											{comment.createdAt
												? new Date(comment.createdAt).toLocaleDateString()
												: '—'}
										</td>
										<td className="py-3 px-4 text-right whitespace-nowrap">
											<Button
												size="sm"
												variant="outline"
												disabled={deletingId === comment._id}
												onClick={() => handleDelete(comment)}
												className="text-red-600 hover:text-red-700 hover:border-red-300">
												<Trash2 className="h-4 w-4" />
											</Button>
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
