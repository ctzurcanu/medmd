import assert from 'node:assert/strict';
import { readdirSync, readFileSync } from 'node:fs';
import test from 'node:test';

// Compare labelled decisions and their destinations. Keep doses, units, inequalities,
// arrow direction and branch text. Ignore presentation, file names and node ids.
function label(s) {
	return s.normalize('NFKC').replace(/<br\s*\/?>/gi, ' ').replace(/&lt;/g, '<').replace(/&gt;/g, '>')
		.replace(/&amp;/g, '&').replace(/\s+/gu, ' ').trim().toLowerCase();
}

function decisions(source) {
	const nodes = new Map();
	const edges = [];
	const lines = source.trim().split('\n').slice(1);
	for (const line of lines) {
		if (!line.trim() || /^\s*(click|classDef|class|style|linkStyle|direction|%%)\b/.test(line)) continue;
		const path = line.replace(/([\w-]+)\s*[[({]+"([^"]+)"[\])}]+/g, (_, id, text) => {
			nodes.set(id, label(text));
			return id;
		}).trim();
		if (/^[\w-]+$/.test(path)) continue;
		const edge = path.match(/^([\w-]+)\s*(-->|-\.->|-\.-)\s*(?:\|"?([^|]*?)"?\|)?\s*([\w-]+)$/);
		assert.ok(edge, 'Check the branch syntax in ' + path);
		edges.push(edge.slice(1));
	}
	const rows = edges.map(([start, arrow, via, end]) => {
		assert.ok(nodes.has(start) && nodes.has(end), 'Unlabelled branch ' + start + ' to ' + end);
		return JSON.stringify([nodes.get(start), arrow, label(via ?? ''), nodes.get(end)]);
	});
	return JSON.stringify([[...nodes.values()].sort(), rows.sort()]);
}

test('renamed or reordered decisions match, changed thresholds and reversed outcomes do not', () => {
	const a = 'flowchart TD\n x{"Age<br/>≥ 65?"} -->|yes| y["Review"]\n x -->|no| z["Stop"]';
	const b = 'flowchart LR\n A -->|"No"| C["Stop"]\n A{"Age ≥ 65?"} -->|yes| B["Review"]';
	assert.equal(decisions(a), decisions(b));
	assert.notEqual(decisions(a), decisions(b.replace('≥', '>')));
	assert.notEqual(decisions(a), decisions(b.replace('yes', 'no').replace('No', 'yes')));
});

test('each labelled clinical flow appears only once across topics', () => {
	const dir = new URL('../src/content/surfaces/', import.meta.url);
	const known = new Map();
	for (const file of readdirSync(dir).filter((f) => f.endsWith('.md'))) {
		const body = readFileSync(new URL(file, dir), 'utf8');
		if (!/^diagram:\s*$/m.test(body)) continue;
		const match = [...body.matchAll(/^```mermaid\s*\n([\s\S]*?)^```/gm)];
		assert.equal(match.length, 1, file);
		const key = decisions(match[0][1]);
		assert.ok(!known.has(key), 'Same clinical decisions in ' + file + ' and ' + known.get(key));
		known.set(key, file);
	}
	assert.ok(known.size);
});

test('source reviews link to distinct diagrams and preserve unresolved work', () => {
	const review = JSON.parse(readFileSync(new URL('../review/sources.json', import.meta.url), 'utf8'));
	const dir = new URL('../src/content/surfaces/', import.meta.url);
	const known = new Set(readdirSync(dir).filter(f => f.endsWith('.md') &&
		/^diagram:\s*$/m.test(readFileSync(new URL(f, dir), 'utf8'))).map(f => f.slice(0, -3)));
	for (const [url, item] of Object.entries(review.decisions)) {
		const ids = item.diagrams ?? [];
		assert.equal(new Set(ids).size, ids.length, url);
		for (const id of ids) assert.ok(known.has(id), url + ' points to missing diagram ' + id);
		const related = item.relatedDiagrams ?? [];
		assert.equal(new Set(related).size, related.length, url);
		for (const id of related) assert.ok(known.has(id), url + ' points to missing alternative ' + id);
		if (['drafted', 'covered', 'partial'].includes(item.status)) assert.ok(ids.length, url);
		else assert.ok(item.note, url);
	}
	for (const [url, item] of Object.entries(review.collections)) {
		if (item.indexed === undefined) continue;
		for (const n of [item.responded, item.pendingIndividualReview]) {
			assert.ok(Number.isInteger(n) && n >= 0 && n <= item.indexed, url);
		}
	}
});

test('guide screening keeps alternate files and unresolved comparisons out of the diagram count', () => {
	const read = (path) => JSON.parse(readFileSync(new URL('../' + path, import.meta.url), 'utf8'));
	const screen = read('review/guide-screening.json');
	const { decisions } = read('review/sources.json');
	const guides = read('src/data/catalogues.json').flatMap(p => p.collections.flatMap(c => c.guides ?? []));
	const records = [...guides, ...read('src/data/documents.json')];
	const sources = new Set(records.flatMap(g => [g.url, ...(g.variants ?? []).map(v => v.url)]));
	for (const [url, item] of Object.entries(screen.material)) {
		assert.ok(sources.has(url) || decisions[url], 'Lost screened source ' + url);
		const reason = screen.pendingAtScreening[url];
		assert.ok(decisions[url] || screen.pendingReasons[reason], 'Missing review disposition ' + url);
		if (item.kind === 'login') assert.equal(item.tokenHash, undefined, 'Sign-in form used as content');
		if (item.tokenHash) assert.match(item.tokenHash, /^[a-f0-9]{64}$/);
	}
	const pairs = new Set();
	for (const { guides: urls, words, numbers, refs } of screen.candidatePairs) {
		assert.equal(new Set(urls).size, 2);
		for (const url of urls) assert.ok(screen.material[url]?.tokenHash, url);
		assert.ok([words, numbers, refs].some(value => value > 0));
		const key = JSON.stringify([...urls].sort());
		assert.ok(!pairs.has(key), 'Repeated comparison ' + key);
		pairs.add(key);
	}
});

test('follow-up reviews keep translated and mirrored sources with their original publication', () => {
	const read = path => JSON.parse(readFileSync(new URL('../' + path, import.meta.url), 'utf8'));
	const { pendingAtScreening, material, followUp } = read('review/guide-screening.json');
	const { decisions } = read('review/sources.json');
	const documents = read('src/data/documents.json');
	const guides = read('src/data/catalogues.json').flatMap(p => p.collections.flatMap(c => c.guides ?? []));
	const archived = [];
	for (const [url, item] of Object.entries(decisions)) {
		if (!item.archived) continue;
		assert.equal(item.status, 'excluded', url);
		assert.ok(!item.diagrams?.length, 'Excluded source credited as evidence ' + url);
		assert.ok(item.archived.title && item.archived.collection && item.note, url);
		archived.push({ ...item.archived, url });
	}
	const owners = new Map();
	const fingerprints = new Map();
	for (const record of [...guides, ...documents, ...archived]) {
		if (record.textHash) {
			assert.ok(!fingerprints.has(record.textHash), 'Repeated guide content ' + record.url);
			fingerprints.set(record.textHash, record.url);
		}
		for (const { url } of [record, ...(record.variants ?? [])]) {
			assert.ok(!owners.has(url), 'Repeated source or alternate edition ' + url);
			owners.set(url, record);
		}
	}
	for (const url of Object.keys(pendingAtScreening)) {
		assert.ok(decisions[url], 'Missing follow-up decision for ' + url);
		const owner = owners.get(url);
		assert.ok(owner, 'Lost original or alternate edition ' + url);
		if (decisions[url].status === 'held') assert.ok(!decisions[url].diagrams?.length, url);
		if (decisions[url].status !== 'drafted') continue;
		assert.ok(owner.id, 'Missing publication for ' + url);
		for (const slug of decisions[url].diagrams) {
			const file = new URL('../src/content/surfaces/' + slug + '.md', import.meta.url);
			assert.ok(readFileSync(file, 'utf8').includes(owner.id + '/'), 'Wrong publication for ' + slug);
		}
	}
	const hashes = new Map();
	for (const [url, entry] of Object.entries(followUp.material)) {
		assert.ok(material[url], url);
		assert.match(entry.tokenHash, /^[a-f0-9]{64}$/);
		if (entry.kind !== 'pdf') continue;
		const owner = owners.get(url);
		assert.ok(owner?.textHash, 'Missing full-text fingerprint for ' + url);
		assert.equal(owners.get(entry.resource), owner, 'PDF filed under a different guide ' + url);
		if (hashes.has(entry.tokenHash)) assert.equal(hashes.get(entry.tokenHash), owner, url);
		hashes.set(entry.tokenHash, owner);
	}
	for (const comparison of followUp.comparisons) {
		assert.ok(comparison.reason && new Set(comparison.guides).size >= 2);
		for (const url of comparison.guides) assert.ok(material[url] && decisions[url], url);
	}
});
