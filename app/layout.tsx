import type { Metadata } from 'next';
import './globals.css';
import { Toaster } from 'react-hot-toast';
import PwaInstall from '@/components/PwaInstall';
import IosAddToHome from '@/components/IosAddToHome';
import Navbar from '@/components/Navbar';
import { ThemeProvider } from '@/components/theme-provider';
import { Analytics } from '@vercel/analytics/next';
import { SessionProvider } from 'next-auth/react';
import BackToTopButton from '@/components/BackToTopButton';
import Script from 'next/script';
import { auth } from '@/auth';
import { SpeedInsights } from '@vercel/speed-insights/next';
import GtmScripts from '@/components/GtmScripts';
import AdSense from './components/AdSense';

export const metadata: Metadata = {
	title: {
		default: 'SpecHype — Gaming specs, news & reviews',
		template: '%s | SpecHype',
	},
	description:
		'Discover the latest gaming news, system requirements, hardware specs, reviews and in-depth insights on games and PC components.',
};

export default async function RootLayout({
	children,
}: Readonly<{
	children: React.ReactNode;
}>) {
	const session = await auth();
	return (
		<html
			lang="en"
			suppressHydrationWarning>
			<head>
				<link
					rel="manifest"
					href="/manifest.json"
				/>
				<meta
					name="theme-color"
					content="#432dd7"
				/>
				<meta
					name="apple-mobile-web-app-capable"
					content="yes"
				/>
				<meta
					name="apple-mobile-web-app-status-bar-style"
					content="default"
				/>
				<link
					rel="apple-touch-icon"
					href="/icon.png"
				/>
				<link
					rel="alternate"
					type="application/rss+xml"
					title="SpecHype Latest Publications"
					href={
						process.env.NEXT_PUBLIC_SITE_URL ?
							`${process.env.NEXT_PUBLIC_SITE_URL}/rss.xml`
						:	'/rss.xml'
					}
				/>

				<meta
					name="google-site-verification"
					content="MYPOB2NHtzPHnWJnT1wGZUzkotBeIVNSdHiS-eWwKNM"
				/>

				{/* Google Analytics */}
				<Script
					src="https://www.googletagmanager.com/gtag/js?id=G-4W89XZZ62S"
					strategy="afterInteractive"
				/>
				<Script
					id="gtag-init"
					strategy="afterInteractive">
					{`
						window.dataLayer = window.dataLayer || [];
						function gtag(){dataLayer.push(arguments);}
						gtag('js', new Date());
						gtag('config', 'G-4W89XZZ62S');
					`}
				</Script>

				<AdSense pId="3533195027100960" />
			</head>
			<body>
				<GtmScripts />
				<SessionProvider session={session}>
					<ThemeProvider
						attribute="class"
						defaultTheme="system"
						enableSystem
						disableTransitionOnChange>
						<Navbar />
						{children}
						<PwaInstall />
						<IosAddToHome />
						<Toaster position="top-right" />
					</ThemeProvider>
				</SessionProvider>
				<BackToTopButton />
				<Analytics />
				<SpeedInsights />
			</body>
		</html>
	);
}
