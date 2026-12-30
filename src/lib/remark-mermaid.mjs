/**
 * Diagrams: a ```mermaid block is drawn as SVG when the site is built, once in light and once in dark colours;
 * the page shows the one of its theme (src/styles/custom.css). No script and no outside server is involved.
 * A mistake in a diagram stops the build; in `npm run dev` it is shown in its place, above the text as it was written.
 */
import { createHash } from 'node:crypto';
import mermaid from 'mermaid';
import { visit } from 'unist-util-visit';

const THEMES = { light: 'default', dark: 'dark' };
const esc = (s) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');

async function draw(source, file, base, strict) {
	const id = `mermaid-${createHash('sha256').update(source).digest('hex').slice(0, 10)}`;
	try {
		let html = '';
		for (const [name, theme] of Object.entries(THEMES)) {
			// The theme is a default: a diagram that names its own keeps it.
			mermaid.initialize({ theme, flowchart: { nodeSpacing: 20, rankSpacing: 35 } });
			const { svg, width } = await mermaid.render(`${id}-${name}`, source);
			// Links to pages of this site begin with "/"; the published site is in a folder of its own.
			const linked = svg.replace(/ href="\/(?!\/)/g, ` href="${base}`);
			html += `<div class="diagram-${name}" style="--diagram-width:${Math.ceil(width)}px">${linked}</div>`;
		}
		return `<div class="diagram not-content">${html}</div>`;
	} catch (error) {
		if (strict) throw new Error(`[mermaid] ${file.path ?? ''}: ${error.message}`);
		console.warn(`[mermaid] ${file.path ?? ''}: ${error.message}`);
		return `<pre class="diagram-error not-content"><strong>${esc(error.message)}</strong>\n\n${esc(source)}</pre>`;
	}
}

// One diagram at a time: the theme is a setting of the whole library, and pages are drawn side by side.
let queue = Promise.resolve();

/** `base`: the folder the site is published in, such as `/medmd`. `strict`: a mistake in a diagram stops the build. */
export default function remarkMermaid({ base = '/', strict = false } = {}) {
	const folder = base.replace(/\/?$/, '/');
	return async (tree, file) => {
		const blocks = [];
		visit(tree, 'code', (node) => {
			if (node.lang === 'mermaid') blocks.push(node);
		});
		// Diagram pages remove their trailing slash in the browser. Resolve sibling
		// links at build time so both forms work, including under a Pages base path.
		if (blocks.length) visit(tree, 'link', (node) => {
			const sibling = node.url.match(/^\.\.\/([a-z0-9-]+)\/?$/);
			if (sibling) node.url = `${folder}diagrams/${sibling[1]}/`;
		});
		for (const node of blocks) {
			const drawn = (queue = queue.then(() => draw(node.value, file, folder, strict)));
			node.type = 'html';
			node.value = await drawn;
		}
	};
}
