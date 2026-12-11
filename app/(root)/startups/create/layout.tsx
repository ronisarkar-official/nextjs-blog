import { Metadata } from 'next';
import '@toast-ui/editor/dist/toastui-editor.css';
import '@toast-ui/editor/dist/theme/toastui-editor-dark.css';

export const metadata: Metadata = {
	title: 'Create Post | SpecHype',
	description: 'Write and publish a new technical article or game spec guide.',
};
export default function Layout({
	children,
}: Readonly<{ children: React.ReactNode }>) {
	return (
		<main className="font-work-sans">
			

			{children}
		</main>
	);
}
