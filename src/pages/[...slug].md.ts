import type { APIRoute, GetStaticPaths } from 'astro';

const markdownFiles = import.meta.glob('../content/docs/**/*.{md,mdx}', {
	query: '?raw',
	import: 'default',
	eager: true,
}) as Record<string, string>;

export const getStaticPaths: GetStaticPaths = () =>
	Object.entries(markdownFiles).map(([filePath, content]) => {
		const slug = filePath
			.replace('../content/docs/', '')
			.replace(/\.(?:md|mdx)$/, '')
			.replace(/\/index$/, '');

		return {
			params: { slug },
			props: { content },
		};
	});

export const GET: APIRoute = ({ props }) =>
	new Response(props.content, {
		headers: { 'Content-Type': 'text/markdown; charset=utf-8' },
	});
