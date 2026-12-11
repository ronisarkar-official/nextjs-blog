'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import {
	LayoutDashboard,
	FileText,
	Users,
	MessageSquare,
	Mail,
	ArrowRightLeft,
	Settings2,
	ExternalLink,
	Menu,
	X,
	ShieldCheck,
} from 'lucide-react';
import { cn } from '@/lib/utils';

interface AdminShellProps {
	user: {
		name?: string | null;
		email?: string | null;
		image?: string | null;
	};
	children: React.ReactNode;
}

const navItems = [
	{ href: '/admin', label: 'Overview', icon: LayoutDashboard, exact: true },
	{ href: '/admin/posts', label: 'Posts', icon: FileText },
	{ href: '/admin/users', label: 'Users & Roles', icon: Users },
	{ href: '/admin/comments', label: 'Comments', icon: MessageSquare },
	{ href: '/admin/subscribers', label: 'Subscribers', icon: Mail },
	{ href: '/admin/redirects', label: 'URL Redirects', icon: ArrowRightLeft },
	{ href: '/admin/system', label: 'System & Cache', icon: Settings2 },
];

export default function AdminShell({ user, children }: AdminShellProps) {
	const pathname = usePathname();
	const [mobileOpen, setMobileOpen] = useState(false);

	const isActive = (href: string, exact?: boolean) => {
		if (exact) return pathname === href;
		return pathname === href || pathname.startsWith(`${href}/`);
	};

	const sidebarContent = (
		<div className="flex flex-col h-full">
			<div className="h-16 px-5 flex items-center justify-between border-b border-slate-200 dark:border-slate-800">
				<Link href="/admin" className="flex items-center gap-2.5 font-semibold text-base">
					<div className="w-8 h-8 rounded-lg bg-indigo-600 text-white flex items-center justify-center">
						<ShieldCheck className="h-4 w-4" />
					</div>
					<span>Spechype Admin</span>
				</Link>
				<button
					type="button"
					onClick={() => setMobileOpen(false)}
					className="lg:hidden p-1.5 rounded-md text-slate-500 hover:bg-slate-100 dark:hover:bg-slate-800"
					aria-label="Close sidebar">
					<X className="h-5 w-5" />
				</button>
			</div>

			<nav className="flex-1 p-3 space-y-1 overflow-y-auto" aria-label="Admin navigation">
				{navItems.map((item) => {
					const Icon = item.icon;
					const active = isActive(item.href, item.exact);
					return (
						<Link
							key={item.href}
							href={item.href}
							onClick={() => setMobileOpen(false)}
							className={cn(
								'flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition-colors',
								active
									? 'bg-indigo-50 text-indigo-700 dark:bg-indigo-950/60 dark:text-indigo-300'
									: 'text-slate-600 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800/70 hover:text-slate-900 dark:hover:text-slate-100',
							)}>
							<Icon className="h-4 w-4 shrink-0" />
							<span>{item.label}</span>
						</Link>
					);
				})}
			</nav>

			<div className="p-3 border-t border-slate-200 dark:border-slate-800 space-y-2">
				<Link
					href="/studio"
					target="_blank"
					className="flex items-center justify-between px-3 py-2 rounded-lg text-xs font-medium text-slate-600 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors">
					<span>Sanity Studio</span>
					<ExternalLink className="h-3.5 w-3.5" />
				</Link>
				<Link
					href="/"
					className="flex items-center justify-between px-3 py-2 rounded-lg text-xs font-medium text-slate-600 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors">
					<span>View Public Site</span>
					<ExternalLink className="h-3.5 w-3.5" />
				</Link>
				<div className="flex items-center gap-3 px-3 py-2 mt-2 rounded-lg bg-slate-100/80 dark:bg-slate-900">
					<img
						src={user.image || '/avatar-placeholder.png'}
						alt={user.name || 'Admin'}
						className="h-8 w-8 rounded-full object-cover border border-slate-200 dark:border-slate-700"
					/>
					<div className="min-w-0 flex-1">
						<p className="text-xs font-semibold truncate">{user.name || 'Admin'}</p>
						<p className="text-[11px] text-slate-500 dark:text-slate-400 truncate">
							{user.email || 'Administrator'}
						</p>
					</div>
				</div>
			</div>
		</div>
	);

	return (
		<div className="flex min-h-screen">
			{/* Desktop Sidebar */}
			<aside className="hidden lg:block w-64 shrink-0 bg-white dark:bg-slate-900 border-r border-slate-200 dark:border-slate-800 sticky top-0 h-screen">
				{sidebarContent}
			</aside>

			{/* Mobile Drawer */}
			{mobileOpen && (
				<div className="lg:hidden fixed inset-0 z-50 flex">
					<div
						className="fixed inset-0 bg-black/50"
						onClick={() => setMobileOpen(false)}
					/>
					<aside className="relative w-64 max-w-[80vw] bg-white dark:bg-slate-900 h-full z-10 shadow-xl">
						{sidebarContent}
					</aside>
				</div>
			)}

			{/* Main Content */}
			<div className="flex-1 flex flex-col min-w-0">
				<header className="lg:hidden h-14 px-4 bg-white dark:bg-slate-900 border-b border-slate-200 dark:border-slate-800 flex items-center justify-between sticky top-0 z-30">
					<button
						type="button"
						onClick={() => setMobileOpen(true)}
						className="p-2 -ml-2 rounded-md text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800"
						aria-label="Open admin menu">
						<Menu className="h-5 w-5" />
					</button>
					<span className="font-semibold text-sm">Spechype Admin</span>
					<div className="w-8" />
				</header>

				<main className="flex-1 p-4 sm:p-6 lg:p-8 max-w-7xl w-full mx-auto">
					{children}
				</main>
			</div>
		</div>
	);
}
