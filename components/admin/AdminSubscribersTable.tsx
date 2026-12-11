'use client';

import React, { useMemo, useState } from 'react';
import toast from 'react-hot-toast';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Card } from '@/components/ui/card';
import { Download, Search, Trash2 } from 'lucide-react';

export interface AdminSubscriberItem {
	_id: string;
	email: string;
	status?: 'subscribed' | 'unsubscribed';
	_createdAt?: string;
}

export default function AdminSubscribersTable({
	initialSubscribers,
}: {
	initialSubscribers: AdminSubscriberItem[];
}) {
	const [subscribers, setSubscribers] =
		useState<AdminSubscriberItem[]>(initialSubscribers);
	const [search, setSearch] = useState('');
	const [statusFilter, setStatusFilter] = useState('all');
	const [busyId, setBusyId] = useState<string | null>(null);

	const filtered = useMemo(() => {
		const q = search.trim().toLowerCase();
		return subscribers.filter((s) => {
			const effectiveStatus = s.status || 'subscribed';
			if (statusFilter !== 'all' && effectiveStatus !== statusFilter) {
				return false;
			}
			if (!q) return true;
			return s.email.toLowerCase().includes(q);
		});
	}, [subscribers, search, statusFilter]);

	const toggleStatus = async (sub: AdminSubscriberItem) => {
		const nextStatus =
			sub.status === 'unsubscribed' ? 'subscribed' : 'unsubscribed';
		try {
			setBusyId(sub._id);
			const res = await fetch('/api/admin/subscribers', {
				method: 'PATCH',
				headers: { 'Content-Type': 'application/json' },
				body: JSON.stringify({ id: sub._id, status: nextStatus }),
			});
			const data = await res.json();
			if (!res.ok) throw new Error(data.error || 'Failed to update subscriber');
			setSubscribers((prev) =>
				prev.map((item) =>
					item._id === sub._id ? { ...item, status: nextStatus } : item,
				),
			);
			toast.success('Subscriber updated');
		} catch (error) {
			toast.error(
				error instanceof Error ? error.message : 'Failed to update subscriber',
			);
		} finally {
			setBusyId(null);
		}
	};

	const handleDelete = async (id: string) => {
		if (!confirm('Remove this subscriber permanently?')) return;
		try {
			setBusyId(id);
			const res = await fetch(`/api/admin/subscribers?id=${encodeURIComponent(id)}`, {
				method: 'DELETE',
			});
			const data = await res.json();
			if (!res.ok) throw new Error(data.error || 'Failed to delete subscriber');
			setSubscribers((prev) => prev.filter((item) => item._id !== id));
			toast.success('Subscriber removed');
		} catch (error) {
			toast.error(
				error instanceof Error ? error.message : 'Failed to delete subscriber',
			);
		} finally {
			setBusyId(null);
		}
	};

	const exportCsv = () => {
		const rows = [
			['Email', 'Status', 'Created At'],
			...filtered.map((s) => [
				s.email,
				s.status || 'subscribed',
				s._createdAt || '',
			]),
		];
		const csv = rows
			.map((row) =>
				row.map((cell) => `"${String(cell).replace(/"/g, '""')}"`).join(','),
			)
			.join('\n');
		const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' });
		const url = URL.createObjectURL(blob);
		const a = document.createElement('a');
		a.href = url;
		a.download = `subscribers-${new Date().toISOString().slice(0, 10)}.csv`;
		a.click();
		URL.revokeObjectURL(url);
	};

	return (
		<div className="space-y-4">
			<div className="flex flex-col sm:flex-row gap-3 justify-between">
				<div className="flex flex-col sm:flex-row gap-3 flex-1">
					<div className="relative flex-1 max-w-md">
						<Search className="h-4 w-4 absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
						<Input
							value={search}
							onChange={(e) => setSearch(e.target.value)}
							placeholder="Search by email..."
							className="pl-9"
						/>
					</div>
					<select
						value={statusFilter}
						onChange={(e) => setStatusFilter(e.target.value)}
						aria-label="Filter by subscription status"
						className="h-10 rounded-md border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 px-3 text-sm">
						<option value="all">All Statuses</option>
						<option value="subscribed">Subscribed</option>
						<option value="unsubscribed">Unsubscribed</option>
					</select>
				</div>
				<Button variant="outline" onClick={exportCsv}>
					<Download className="h-4 w-4 mr-2" />
					Export CSV
				</Button>
			</div>

			<Card className="overflow-hidden border-slate-200 dark:border-slate-800">
				<div className="overflow-x-auto">
					<table className="w-full text-sm text-left">
						<thead className="bg-slate-50 dark:bg-slate-900/70 border-b border-slate-200 dark:border-slate-800 text-slate-600 dark:text-slate-400">
							<tr>
								<th className="py-3 px-4 font-medium">Email</th>
								<th className="py-3 px-4 font-medium">Status</th>
								<th className="py-3 px-4 font-medium">Subscribed On</th>
								<th className="py-3 px-4 font-medium text-right">Actions</th>
							</tr>
						</thead>
						<tbody className="divide-y divide-slate-200 dark:divide-slate-800">
							{filtered.length === 0 ? (
								<tr>
									<td colSpan={4} className="py-8 text-center text-slate-500">
										No subscribers found.
									</td>
								</tr>
							) : (
								filtered.map((sub) => {
									const isSubscribed = sub.status !== 'unsubscribed';
									return (
										<tr
											key={sub._id}
											className="hover:bg-slate-50/70 dark:hover:bg-slate-900/40">
											<td className="py-3 px-4 font-medium">{sub.email}</td>
											<td className="py-3 px-4">
												<Badge
													className={
														isSubscribed
															? 'bg-emerald-100 text-emerald-800 dark:bg-emerald-950 dark:text-emerald-300'
															: 'bg-slate-100 text-slate-700 dark:bg-slate-800 dark:text-slate-300'
													}>
													{isSubscribed ? 'Subscribed' : 'Unsubscribed'}
												</Badge>
											</td>
											<td className="py-3 px-4 text-slate-500">
												{sub._createdAt
													? new Date(sub._createdAt).toLocaleDateString()
													: '—'}
											</td>
											<td className="py-3 px-4 text-right whitespace-nowrap">
												<div className="inline-flex items-center gap-2">
													<Button
														size="sm"
														variant="outline"
														disabled={busyId === sub._id}
														onClick={() => toggleStatus(sub)}>
														{isSubscribed ? 'Unsubscribe' : 'Resubscribe'}
													</Button>
													<Button
														size="sm"
														variant="outline"
														disabled={busyId === sub._id}
														onClick={() => handleDelete(sub._id)}
														className="text-red-600 hover:text-red-700 hover:border-red-300">
														<Trash2 className="h-4 w-4" />
													</Button>
												</div>
											</td>
										</tr>
									);
								})
							)}
						</tbody>
					</table>
				</div>
			</Card>
		</div>
	);
}
