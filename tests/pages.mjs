// Run after Astro builds the exact directory that will be uploaded to Pages.
import assert from 'node:assert/strict';
import { readdirSync, readFileSync, statSync } from 'node:fs';

const read = (path) => readFileSync('dist/' + path, 'utf8');
const files = readdirSync('dist', { recursive: true });
let bytes = 0;
for (const file of files) {
	const stat = statSync('dist/' + file);
	if (stat.isFile()) bytes += stat.size;
}
console.log(`Pages site: ${(bytes / 1e6).toFixed(1)} MB`);
assert.ok(bytes <= 1_000_000_000, 'The published site exceeds the GitHub Pages 1 GB limit');

const home = read('index.html');
const medical = read('medical-index/index.html');
const match = home.match(/data-sidebar="([^"]*\/)(sidebar\/[a-f0-9]+\.json)"/);
assert.ok(match, 'Missing shared navigation URL');
const [, base, file] = match;
const lists = JSON.parse(read(file));
const pending = new Set(Array.from(home.matchAll(/data-list="([^"]+)"/g), (m) => m[1]));
const anchors = new Set(Array.from(medical.matchAll(/\bid="([^"]+)"/g), (m) => m[1]));
const diagrams = new Set();
for (const [id, links] of Object.entries(lists)) {
	assert.ok(pending.delete(id), `Unknown sidebar list ${id}`);
	if (id.startsWith('topic-')) {
		assert.ok(home.includes(`href="${base}#${id}"`) && home.includes(`id="${id}"`), `Missing fallback for ${id}`);
		for (const { href } of links) {
			assert.ok(href.startsWith(base + 'diagrams/') && !diagrams.has(href), `Invalid or repeated diagram ${href}`);
			diagrams.add(href);
		}
	} else {
		assert.ok(anchors.has(id), `Missing medical index section ${id}`);
		for (const { href } of links) {
			assert.ok(href.startsWith(base + 'medical-index#') && anchors.has(href.split('#')[1]), `Missing index target ${href}`);
		}
	}
}
assert.equal(pending.size, 0, `Missing lists: ${[...pending]}`);
assert.ok(diagrams.size > 0, 'No diagram links');
const homeLinks = Array.from(home.matchAll(/href="([^"]+)"/g), (m) => m[1]).filter((href) => href.startsWith(base + 'diagrams/'));
assert.deepEqual([...diagrams].sort(), homeLinks.sort(), 'Sidebar and home page disagree');
for (const href of diagrams) {
	const page = read(href.slice(base.length) + '/index.html');
	assert.ok(page.includes(`data-sidebar="${base}${file}"`), `Wrong navigation file for ${href}`);
	const current = page.match(/<a [^>]*aria-current="page"[^>]*>/)?.[0];
	assert.ok(current?.includes(`href="${href}"`), `Missing current diagram in sidebar for ${href}`);
}
console.log(`Checked ${diagrams.size} diagrams and ${Object.keys(lists).length} sidebar lists.`);
