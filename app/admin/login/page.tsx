import React from 'react';
import Link from 'next/link';
import { redirect } from 'next/navigation';
import { signIn } from '@/auth';
import { getAdminSession } from '@/lib/admin-auth';
import { LogIn, ShieldCheck, ArrowLeft } from 'lucide-react';
import { Button } from '@/components/ui/button';
import {
	Card,
	CardContent,
	CardDescription,
	CardHeader,
	CardTitle,
} from '@/components/ui/card';

async function handleSignIn() {
	'use server';
	await signIn('github', { redirectTo: '/admin' });
}

export default async function AdminLoginPage() {
	const { session, isAdmin } = await getAdminSession();

	if (session?.id && isAdmin) {
		redirect('/admin');
	}

	if (session?.id && !isAdmin) {
		redirect('/admin/unauthorized');
	}

	return (
		<div className="min-h-screen flex flex-col items-center justify-center p-4">
			<Card className="w-full max-w-md border-slate-200 dark:border-slate-800 shadow-lg">
				<CardHeader className="text-center space-y-2">
					<div className="mx-auto w-12 h-12 rounded-xl bg-indigo-50 dark:bg-indigo-950/60 flex items-center justify-center text-indigo-600 dark:text-indigo-400">
						<ShieldCheck className="h-6 w-6" />
					</div>
					<CardTitle className="text-2xl font-bold">Admin Console</CardTitle>
					<CardDescription>
						Sign in with an authorized GitHub account to access Spechype
						administration.
					</CardDescription>
				</CardHeader>
				<CardContent className="space-y-4">
					<form action={handleSignIn}>
						<Button type="submit" className="w-full bg-indigo-600 hover:bg-indigo-700 text-white">
							<LogIn className="h-4 w-4 mr-2" />
							Sign in with GitHub
						</Button>
					</form>
					<div className="text-center">
						<Link
							href="/"
							className="inline-flex items-center gap-1.5 text-sm text-slate-500 hover:text-slate-900 dark:text-slate-400 dark:hover:text-slate-100">
							<ArrowLeft className="h-3.5 w-3.5" />
							Back to site
						</Link>
					</div>
				</CardContent>
			</Card>
		</div>
	);
}
