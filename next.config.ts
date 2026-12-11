// next.config.ts
import { withSentryConfig } from '@sentry/nextjs';
import type { NextConfig } from 'next';

// --- added for PWA ---
import nextPwa from 'next-pwa';
// @ts-expect-error: No types for 'next-pwa/cache'
import runtimeCaching from 'next-pwa/cache.js';

const withPWA = nextPwa({
	dest: 'public',
	disable: process.env.NODE_ENV === 'development', // don't register SW in dev
	register: true,
	skipWaiting: true,
	runtimeCaching,
});
// --- end PWA additions ---

const nextConfig: NextConfig = {
	// reactCompiler: true,
	webpack(config) {
		config.module.parser = {
			...config.module.parser,
			javascript: {
				...config.module.parser?.javascript,
				exportsPresence: 'warn',
			},
		};
		return config;
	},
	images: {
		qualities: [25, 50, 60, 75],
		remotePatterns: [
			{
				protocol: 'https',
				hostname: 'ik.imagekit.io',
				port: '',
				pathname: '/**',
			},
			{
				protocol: 'https',
				hostname: '*.cloudfront.net',
				port: '',
				pathname: '/**',
			},
			{
				protocol: 'https',
				hostname: 'avatars.githubusercontent.com',
				port: '',
				pathname: '/**',
			},
			{
				protocol: 'https',
				hostname: 'cdn.sanity.io',
				port: '',
				pathname: '/**',
			},
		],
	},
	// add redirects here instead of a separate CommonJS export
	async redirects() {
		return [
			{
				source: '/games/borderlands-4-requirements.html',

				destination: '/startups/borderlands-4-system-requirements',
				permanent: true,
			},
			{
				source: '/2025/09/battlefield-6-system-requirements.html',
				destination: '/startups/battlefield-6-system-requirements',
				permanent: true,
			},
			{
				source: '/2025/09/arc-raiders-system-requirements.html',
				destination: '/',
				permanent: true,
			},
			{
				source: '/2025/09/borderlands-4-system-requirements.html',
				destination: '/startups/borderlands-4-system-requirements',
				permanent: true,
			},
		];
	},
	experimental: {
		turbopackFileSystemCacheForDev: true,

		// after: true,
		disableOptimizedLoading: true,
	},
	devIndicators: {
		position: 'bottom-right',
	},
};

// wrap with PWA THEN wrap with Sentry (keep your Sentry options unchanged)
export default withSentryConfig(withPWA(nextConfig), {
	org: 'spechype',
	project: 'javascript-nextjs',
	silent: !process.env.CI,
	widenClientFileUpload: true,
	disableLogger: true,
	automaticVercelMonitors: true,
});
