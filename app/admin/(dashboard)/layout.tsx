import React from 'react';
import { requireAdmin } from '@/lib/admin-auth';
import AdminShell from '@/components/admin/AdminShell';

export const dynamic = 'force-dynamic';

export default async function AdminDashboardLayout({
	children,
}: {
	children: React.ReactNode;
}) {
	const session = await requireAdmin();

	return <AdminShell user={session.user}>{children}</AdminShell>;
}
