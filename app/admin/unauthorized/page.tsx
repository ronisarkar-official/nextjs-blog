import React from 'react';
import Link from 'next/link';
import { signOut } from '@/auth';
import { ShieldAlert, ArrowLeft, LogOut } from 'lucide-react';
import { Button } from '@/components/ui/button';
import {
	Card,
	CardContent,
	CardDescription,
	CardHeader,
	CardTitle,
} from '@/components/ui/card';

async function handleSignOut() {
	'use server';
	await signOut({ redirectTo: '/admin/login' });
}

export default function AdminUnauthorizedPage() {
	return (
		<div className="min-h-screen flex items-center justify-center p-4">
			<Card className="w-full max-w-md border-red-200 dark:border-red-900/50 shadow-lg">
				<CardHeader className="text-center space-y-2">
					<div className="mx-auto w-12 h-12 rounded-xl bg-red-50 dark:bg-red-950/50 flex items-center justify-center text-red-600 dark:text-red-400">
						<ShieldAlert className="h-6 w-6" />
					</div>
					<CardTitle className="text-2xl font-bold">403 — Access Denied</CardTitle>
					<CardDescription>
						Your account does not have administrator privileges to access this
						console.
					</CardDescription>
				</CardHeader>
				<CardContent className="flex flex-col gap-3">
					<Button asChild variant="outline" className="w-full">
						<Link href="/">
							<ArrowLeft className="h-4 w-4 mr-2" />
							Return to Homepage
						</Link>
					</Button>
					<form action={handleSignOut}>
						<Button
							type="submit"
							variant="ghost"
							className="w-full text-red-600 hover:text-red-700 hover:bg-red-50 dark:text-red-400 dark:hover:bg-red-950/30">
							<LogOut className="h-4 w-4 mr-2" />
							Sign out and switch account
						</Button>
					</form>
				</CardContent>
			</Card>
		</div>
	);
}
