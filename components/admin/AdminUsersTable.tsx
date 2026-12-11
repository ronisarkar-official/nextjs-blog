'use client';

import React, { useMemo, useState } from 'react';
import toast from 'react-hot-toast';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Card } from '@/components/ui/card';
import { Search, ShieldCheck, Ban, CheckCircle2 } from 'lucide-react';

export interface AdminUserItem {
	_id: string;
	id?: number;
	name?: string;
	username?: string;
	email?: string;
	image?: string;
	role?: 'admin' | 'author' | string;
	banned?: boolean;
	postCount?: number;
	_createdAt?: string;
}

export default function AdminUsersTable({
	initialUsers,
	currentUserId,
}: {
	initialUsers: AdminUserItem[];
	currentUserId: string;
}) {
	const [users, setUsers] = useState<AdminUserItem[]>(initialUsers);
	const [search, setSearch] = useState('');
	const [busyId, setBusyId] = useState<string | null>(null);

	const filtered = useMemo(() => {
		const q = search.trim().toLowerCase();
		if (!q) return users;
		return users.filter(
			(u) =>
				(u.name ?? '').toLowerCase().includes(q) ||
				(u.username ?? '').toLowerCase().includes(q) ||
				(u.email ?? '').toLowerCase().includes(q),
		);
	}, [users, search]);

	const updateUser = async (
		user: AdminUserItem,
		patch: { role?: 'admin' | 'author'; banned?: boolean },
	) => {
		try {
			setBusyId(user._id);
			const res = await fetch(`/api/admin/users/${encodeURIComponent(user._id)}`, {
				method: 'PATCH',
				headers: { 'Content-Type': 'application/json' },
				body: JSON.stringify(patch),
			});
			const data = await res.json();
			if (!res.ok) {
				throw new Error(data.error || 'Failed to update user');
			}
			setUsers((prev) =>
				prev.map((u) => (u._id === user._id ? { ...u, ...patch } : u)),
			);
			toast.success('User updated');
		} catch (error) {
			toast.error(
				error instanceof Error ? error.message : 'Failed to update user',
			);
		} finally {
			setBusyId(null);
		}
	};

	return (
		<div className="space-y-4">
			<div className="relative max-w-md">
				<Search className="h-4 w-4 absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
				<Input
					value={search}
					onChange={(e) => setSearch(e.target.value)}
					placeholder="Search users by name, username, or email..."
					className="pl-9"
				/>
			</div>

			<Card className="overflow-hidden border-slate-200 dark:border-slate-800">
				<div className="overflow-x-auto">
					<table className="w-full text-sm text-left">
						<thead className="bg-slate-50 dark:bg-slate-900/70 border-b border-slate-200 dark:border-slate-800 text-slate-600 dark:text-slate-400">
							<tr>
								<th className="py-3 px-4 font-medium">User</th>
								<th className="py-3 px-4 font-medium">Email</th>
								<th className="py-3 px-4 font-medium">Posts</th>
								<th className="py-3 px-4 font-medium">Role</th>
								<th className="py-3 px-4 font-medium">Status</th>
								<th className="py-3 px-4 font-medium text-right">Actions</th>
							</tr>
						</thead>
						<tbody className="divide-y divide-slate-200 dark:divide-slate-800">
							{filtered.map((user) => {
								const isSelf = user._id === currentUserId;
								const isAdmin = user.role === 'admin';
								const isBanned = Boolean(user.banned);

								return (
									<tr
										key={user._id}
										className="hover:bg-slate-50/70 dark:hover:bg-slate-900/40">
										<td className="py-3 px-4">
											<div className="flex items-center gap-3">
												<img
													src={user.image || '/avatar-placeholder.png'}
													alt={user.name || 'User'}
													className="h-8 w-8 rounded-full object-cover"
												/>
												<div>
													<div className="font-medium flex items-center gap-1.5">
														<span>{user.name || 'Unnamed'}</span>
														{isSelf && (
															<Badge variant="outline" className="text-[10px]">
																You
															</Badge>
														)}
													</div>
													<div className="text-xs text-slate-500">
														@{user.username || 'unknown'}
													</div>
												</div>
											</div>
										</td>
										<td className="py-3 px-4 text-slate-600 dark:text-slate-400">
											{user.email || '—'}
										</td>
										<td className="py-3 px-4 tabular-nums">
											{user.postCount ?? 0}
										</td>
										<td className="py-3 px-4">
											<Badge
												className={
													isAdmin
														? 'bg-indigo-100 text-indigo-800 dark:bg-indigo-950 dark:text-indigo-300'
														: 'bg-slate-100 text-slate-700 dark:bg-slate-800 dark:text-slate-300'
												}>
												{isAdmin ? 'Admin' : 'Author'}
											</Badge>
										</td>
										<td className="py-3 px-4">
											{isBanned ? (
												<Badge variant="destructive">Banned</Badge>
											) : (
												<Badge
													variant="outline"
													className="text-emerald-600 border-emerald-200 dark:border-emerald-900">
													Active
												</Badge>
											)}
										</td>
										<td className="py-3 px-4 text-right whitespace-nowrap">
											<div className="inline-flex items-center gap-2">
												<Button
													size="sm"
													variant="outline"
													disabled={busyId === user._id || isSelf}
													onClick={() =>
														updateUser(user, {
															role: isAdmin ? 'author' : 'admin',
														})
													}>
													<ShieldCheck className="h-3.5 w-3.5 mr-1.5" />
													{isAdmin ? 'Demote' : 'Make Admin'}
												</Button>
												<Button
													size="sm"
													variant="outline"
													disabled={busyId === user._id || isSelf}
													onClick={() =>
														updateUser(user, { banned: !isBanned })
													}
													className={
														isBanned
															? 'text-emerald-600 hover:text-emerald-700'
															: 'text-red-600 hover:text-red-700'
													}>
													{isBanned ? (
														<>
															<CheckCircle2 className="h-3.5 w-3.5 mr-1.5" />
															Unban
														</>
													) : (
														<>
															<Ban className="h-3.5 w-3.5 mr-1.5" />
															Ban
														</>
													)}
												</Button>
											</div>
										</td>
									</tr>
								);
							})}
						</tbody>
					</table>
				</div>
			</Card>
		</div>
	);
}
