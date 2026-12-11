'use client';

import { useEffect } from 'react';

/**
 * Client-side event delegation handler for code block "Copy" buttons
 * rendered inside server-processed article HTML.
 */
export default function ArticleCopyHandler({
	containerId,
}: {
	containerId: string;
}) {
	useEffect(() => {
		const container = document.getElementById(containerId);
		if (!container) return;

		const handleClick = async (event: MouseEvent) => {
			const target = event.target as HTMLElement | null;
			const button = target?.closest<HTMLButtonElement>(
				'button[data-copy-target]',
			);
			if (!button || !container.contains(button)) return;

			const selector = button.getAttribute('data-copy-target');
			if (!selector) return;

			const codeEl = container.querySelector<HTMLElement>(selector);
			if (!codeEl) return;

			try {
				await navigator.clipboard.writeText(codeEl.innerText);
				button.innerText = 'Copied';
			} catch {
				button.innerText = 'Error';
			}

			setTimeout(() => {
				button.innerText = 'Copy';
			}, 1500);
		};

		container.addEventListener('click', handleClick);
		return () => container.removeEventListener('click', handleClick);
	}, [containerId]);

	return null;
}
