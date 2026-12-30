// @ts-check
import { defineConfig } from 'astro/config';
import starlight from '@astrojs/starlight';
import remarkMath from 'remark-math';
import rehypeKatex from 'rehype-katex';
import remarkMarks from './src/lib/remark-marks.mjs';
import remarkMermaid from './src/lib/remark-mermaid.mjs';

// GitHub Pages: the deploy workflow (.github/workflows/deploy.yml) sets SITE and BASE_PATH.
const base = process.env.BASE_PATH || '/';
export default defineConfig({
	site: process.env.SITE || 'https://example.github.io',
	base,
	redirects: { '/diagrams/kidney-trauma': `${base.replace(/\/?$/, '/')}diagrams/kidney-injury/` },
	// `[words]{#id}` in Markdown makes a linkable mark (see src/lib/remark-marks.mjs)
	// `$…$` and `$$…$$` are LaTeX, drawn by KaTeX when the site is built
	// ```mermaid blocks are diagrams, drawn then too (see src/lib/remark-mermaid.mjs)
	markdown: { remarkPlugins: [remarkMath, remarkMarks, [remarkMermaid, { base, strict: process.argv.includes('build') }]], rehypePlugins: [rehypeKatex] },
	integrations: [
		starlight({
			title: 'medmd',
			logo: { src: './src/assets/rfr.svg', alt: 'medmd' },
			favicon: '/rfr.svg',
			head: [
				{ tag: 'link', attrs: { rel: 'apple-touch-icon', href: `${base.replace(/\/?$/, '/')}rfr.png` } },
				// GitHub Pages adds a slash to every page's address; show it without: /diagrams/hypertension-screening
				{ tag: 'script', content: `if (location.pathname.length > ${base.replace(/\/?$/, '/').length} && location.pathname.endsWith('/')) history.replaceState(history.state, '', location.pathname.slice(0, -1) + location.search + location.hash);` },
			],
			customCss: ['@fontsource/roboto-condensed/400.css', '@fontsource/roboto-condensed/400-italic.css', '@fontsource/roboto-condensed/600.css', '@fontsource/roboto-condensed/700.css', 'katex/dist/katex.min.css', './src/styles/custom.css'],
			// The sidebar holds the relation types, the diagrams, the medical index and the sources.
			components: {
				SiteTitle: './src/components/SiteTitle.astro',
				Sidebar: './src/components/Sidebar.astro',
				PageTitle: './src/components/PageTitle.astro',
				MarkdownContent: './src/components/MarkdownContent.astro',
				Footer: './src/components/Footer.astro',
				ThemeSelect: './src/components/ThemeSelect.astro',
			},
			// Light, dark and "auto" (follows the system) are built in.
			// No hand-made sidebar sections: src/components/Sidebar.astro makes them from the content.
			sidebar: [],
		}),
	],
});
