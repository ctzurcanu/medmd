import { createHash } from 'node:crypto';
import { z } from 'astro/zod';

// Discovery is link-only. A catalogue never grants permission to adapt its contents.
const label = z.string().trim().min(1);
const link = z.strictObject({ title: label, url: z.url({ protocol: /^https$/ }).regex(/^\S+$/) });
const publication = link.extend({
	variants: z.array(link.extend({ kind: z.enum(['translation', 'mirror', 'format', 'setting']) })).optional(),
	textHash: z.string().regex(/^[a-f0-9]{64}$/).optional(),
	doi: z.string().regex(/^10\.\d{4,9}\/\S+$/).optional(),
});
const collection = link.extend({
	kind: z.enum(['algorithms', 'pathways', 'guidelines']),
	scope: label,
	guides: z.array(publication).default([]),
});
const fields = { checked: z.iso.date(), collections: z.array(collection).min(1) };
const publisher = z.union([
	z.strictObject({ authority: label, ...fields }),
	z.strictObject({ name: label, region: label, ...fields }),
]);

const words = (s) => s.normalize('NFKD').toLowerCase().replace(/[^\p{L}\p{N}]/gu, '');

// Compare the complete extracted text. Preserve numbers, symbols and punctuation:
// a change to a threshold or a dose can alter a clinical decision.
export function textFingerprint(text) {
	const normalized = text.normalize('NFKC').replace(/\s+/gu, ' ').trim();
	if (normalized.length < 200) return undefined;
	return createHash('sha256').update(normalized).digest('hex');
}

/** Compare destinations across publishers. Preserve query parameters that identify a resource. */
export function sourceKey(url) {
	const u = new URL(url);
	const host = u.hostname.toLowerCase().replace(/^www\./, '');
	const path = decodeURI(u.pathname).replace(/\/+$/, '').toLowerCase();
	if (['ncbi.nlm.nih.gov', 'pmc.ncbi.nlm.nih.gov'].includes(host)) {
		const id = path.match(/^\/(?:pmc\/)?articles\/(pmc\d+)(?:\/|$)/);
		if (id) return id[1];
	}
	const doi = path.replace(/%2f/g, '/').match(/\/(10\.\d{4,9}\/.+)$/);
	if (doi) return 'doi:' + doi[1].replace(/\.pdf$/, '');
	for (const key of [...u.searchParams.keys()]) {
		if (/^(utm_.*|fbclid|gclid|trk|mc_cid|mc_eid)$/i.test(key)) u.searchParams.delete(key);
	}
	u.searchParams.sort();
	return host + path + u.search;
}

/** Run on the raw arrays, before a loader can overwrite a repeated id. */
export function checkCatalogues(input, authorities, documents) {
	const known = new Map();
	function claim(key, where) {
		if (known.has(key)) throw new Error(`[sources] Duplicate ${key} in ${where} and ${known.get(key)}`);
		known.set(key, where);
	}
	const byId = new Map();
	const sites = new Map();
	for (const a of authorities) {
		claim('authority ' + a.id, a.name);
		claim('publisher ' + words(a.name), a.name);
		byId.set(a.id, a);
		sites.set(sourceKey(a.site), a);
	}
	function register(name, { title, url, variants, doi, textHash }) {
		const where = `${name} / ${title}`;
		const destination = sourceKey(url);
		claim('URL ' + destination, where);
		if (doi && destination !== 'doi:' + doi.toLowerCase()) claim('URL doi:' + doi.toLowerCase(), where);
		if (textHash) claim('content ' + textHash, where);
		claim('title ' + words(name) + '/' + words(title), where);
		for (const v of variants ?? []) {
			claim('URL ' + sourceKey(v.url), where + ' (' + v.kind + ')');
			if (words(v.title) !== words(title)) claim('title ' + words(name) + '/' + words(v.title), where);
		}
	}
	for (const d of documents) {
		claim('document ' + d.id, d.title);
		const a = byId.get(d.authority);
		if (!a) throw new Error(`[sources] Unknown authority ${d.authority} for ${d.id}`);
		register(a.name, publication.parse({
			title: d.title, url: d.url, variants: d.variants, doi: d.doi, textHash: d.textHash,
		}));
	}
	return z.array(publisher).parse(input).map((p) => {
		const a = 'authority' in p ? byId.get(p.authority) : p;
		if (!a) throw new Error(`[sources] Unknown catalogue authority ${p.authority}`);
		if (!('authority' in p)) claim('publisher ' + words(a.name), a.name);
		claim('catalogue ' + words(a.name), a.name);
		for (const c of p.collections) {
			const existing = sites.get(sourceKey(c.url));
			if (existing && existing !== a) throw new Error(`[sources] ${c.url} already belongs to ${existing.id}`);
			register(a.name, c);
			for (const guide of c.guides) register(a.name, guide);
		}
		return { ...p, name: a.name, region: a.region, short: a.short ?? '' };
	}).sort((a, b) => a.name.localeCompare(b.name, 'en'));
}
