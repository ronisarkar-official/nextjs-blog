import type { Metadata } from 'next';
import React from 'react';
import { Toaster } from 'react-hot-toast';

export const metadata: Metadata = {
	title: {
		default: 'Admin Console | Spechype',
		template: '%s | Admin Console',
	},
	robots: {
		index: false,
		follow: false,
	},
};

export default function AdminRootLayout({
	children,
}: {
	children: React.ReactNode;
}) {
	return (
		<div className="min-h-screen bg-slate-50 dark:bg-slate-950 text-slate-900 dark:text-slate-100">
			<Toaster position="top-right" />
			{children}
		</div>
	);
}
