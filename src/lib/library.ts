/**
 * The library: guideline diagrams (surfaces with a `diagram` part), the documents they come from
 * (src/data/documents.json) and the organisations behind those (src/data/authorities.json).
 * Every diagram is checked here, and a mistake stops the build: a box that names no source, a source that
 * does not exist, or a document whose terms do not allow diagrams to be made from it.
 */
import { getCollection, type CollectionEntry } from 'astro:content';
import { ANAMNESIS, TOPICS } from '../content.config';
import subtopics from '../data/subtopics.json';

export type Surface = CollectionEntry<'surfaces'>;
export type Diagram = NonNullable<Surface['data']['diagram']>;
/** What a link writes before the id of a box: "box:confirm". */
export const BOX = 'box:';

const documents = new Map((await getCollection('documents')).map((d) => [d.id, d.data]));
const authorities = new Map((await getCollection('authorities')).map((a) => [a.id, a.data]));
const licenses = new Map((await getCollection('licenses')).map((l) => [l.id, l.data]));
/** A licence by the id of its file, with the address of its page. */
export function license(id: string, where: string) {
	const l = licenses.get(id);
	if (!l) throw new Error(`[${where}] no licence "${id}" in licenses/`);
	return { ...l, id, href: `${import.meta.env.BASE_URL.replace(/\/?$/, '/')}licenses/${id}` };
}
for (const [id, d] of documents) license(d.license.id, `documents: ${id}`);
for (const [id, d] of documents) if (!authorities.has(d.authority)) throw new Error(`[documents] "${id}": no authority "${d.authority}" in src/data/authorities.json`);

/** The ids of the boxes in the ```mermaid flowcharts of a text: words followed by an opening bracket. */
export function boxIds(md = '') {
	const ids = new Set<string>();
	for (const [, source] of md.matchAll(/^```mermaid\n([\s\S]*?)^```/gm)) {
		if (!/^\s*(flowchart|graph)\b/.test(source)) continue;
		// Without the words in quotation marks, which may hold brackets of their own.
		for (const line of source.replace(/"[^"]*"/g, '""').split('\n').slice(1))
			if (!/^\s*(click|style|classDef|class|linkStyle|subgraph|direction|%%)/.test(line)) for (const [, id] of line.matchAll(/([A-Za-z][\w-]*)\s*(?=[[({])/g)) ids.add(id);
	}
	return [...ids];
}

/** "who-htn-2021/1a" → its document, authority and recommendation. */
function recommendation(ref: string, where: string) {
	const [docId, number] = ref.split('/');
	const doc = documents.get(docId);
	const rec = doc?.recommendations.find((r) => r.id === number);
	if (!doc || !rec) throw new Error(`[${where}] no recommendation "${ref}" in src/data/documents.json`);
	const authority = authorities.get(doc.authority)!;
	if (authority.use !== 'adapt') throw new Error(`[${where}] "${ref}": the terms of ${authority.short} do not allow diagrams made from its documents`);
	if (doc.status === 'found') throw new Error(`[${where}] "${ref}": check the licence of "${docId}" first, then set its status to "allowed"`);
	return { doc, docId, rec, authority };
}

/** The references of a diagram, once each, in the order of its boxes. */
const references = (d: Diagram) => [...new Set(Object.values(d.boxes).flatMap((b) => (b === 'none' ? [] : b)))];

export function sourcesOf(d: Diagram, where = 'diagram') {
	const found = references(d).map((r) => recommendation(r, where));
	return {
		documents: [...new Map(found.map((f) => [f.docId, f.doc])).values()],
		authorities: [...new Set(found.map((f) => f.authority))],
	};
}

/** The surface with its recommendations as cards, each joined to the boxes that come from it. */
export async function withEvidence(entry: Surface) {
	const { data, id, body } = entry;
	license(data.license.id, id);
	const { diagram } = data;
	if (!diagram) return data as typeof data & { columns: any[] };
	const drawn = boxIds(body);
	for (const box of drawn) if (!(box in diagram.boxes)) throw new Error(`[${id}] box "${box}" is not listed under diagram.boxes: name its recommendations, or "none"`);
	for (const box of Object.keys(diagram.boxes)) if (!drawn.includes(box)) throw new Error(`[${id}] diagram.boxes lists "${box}", which the flowchart does not have`);
	// What is made from a share-alike document keeps its licence.
	for (const doc of sourcesOf(diagram, id).documents)
		if (license(doc.license.id, id).shareAlike && doc.license.id !== data.license.id) throw new Error(`[${id}] made from ${doc.short}, so its license must be "${doc.license.id}"`);
	const cards = references(diagram).map((ref) => {
		const { doc, rec } = recommendation(ref, id);
		return { id: `rec:${ref}`, source: doc.short, url: doc.url, number: rec.id, text: rec.text, grade: rec.grade };
	});
	const columns: any[] = data.columns.map((c) => (c.kind === 'evidence' ? { ...c, items: cards } : c));
	const shown = data.columns.some((c) => c.kind === 'evidence');
	const links = Object.entries(diagram.boxes).flatMap(([box, refs]) => (refs === 'none' || !shown ? [] : refs.map((r) => ({ from: BOX + box, to: `rec:${r}`, type: 'based-on' }))));
	return { ...data, columns, links: [...links, ...data.links] };
}

const text = (v: string | Record<string, string>) => (typeof v === 'string' ? v : (v.en ?? Object.values(v)[0]));
export const base = import.meta.env.BASE_URL.replace(/\/?$/, '/');
const surfaces = await getCollection('surfaces');

export const diagrams = surfaces
	.filter((s) => s.data.diagram)
	.map((s) => {
		const d = s.data.diagram!;
		const parts = s.data.columns.flatMap((c) => (c.kind === 'anatomy' ? c.items.map((i) => text(i.label)) : []));
		return { id: s.id, title: text(s.data.title), href: `${base}diagrams/${s.id}`, diagram: d, parts, ...sourcesOf(d, s.id) };
	})
	.sort((a, b) => a.title.localeCompare(b.title));

const group = <T extends string>(names: readonly T[], of: (d: (typeof diagrams)[number]) => T | undefined) =>
	names.map((name) => ({ name, entries: diagrams.filter((d) => of(d) === name) })).filter((t) => t.entries.length);

/** The diagrams about taking a history, under their categories, in the order of ANAMNESIS. */
export const anamnesis = group(ANAMNESIS, (d) => d.diagram.anamnesis);

/** The other diagrams under their topics, in the order of TOPICS. */
export const topics = group(TOPICS, (d) => (d.diagram.anamnesis ? undefined : d.diagram.topic));

// Keep the counts and alphabetical order of the medical index. A misplaced
// diagram must not disappear from navigation or appear in two subgroups.
const sections: Record<string, Record<string, string[]>> = subtopics;
for (const name of Object.keys(sections)) {
	if (!topics.some((topic) => topic.name === name)) throw new Error(`Unknown topic in subtopics.json: ${name}`);
}
function subdivide(topic: (typeof topics)[number]) {
	const section = sections[topic.name];
	if (!section) return undefined;
	const remaining = new Set(topic.entries.map((d) => d.id));
	const groups = Object.entries(section).map(([name, ids]) => {
		for (const id of ids) {
			if (!remaining.delete(id)) throw new Error(`[${topic.name} / ${name}] Duplicate or misplaced diagram: ${id}`);
		}
		return { name, entries: topic.entries.filter((d) => ids.includes(d.id)) };
	});
	if (remaining.size) throw new Error(`[${topic.name}] Assign a group in subtopics.json for ${[...remaining].join(', ')}`);
	return groups;
}

const slug = (s: string) => s.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');

/** The same clinical classification and anchors drive the home page and sidebar. */
export const tree = [
	{ name: 'Anamnesis', groups: anamnesis, entries: anamnesis.flatMap((a) => a.entries) },
	...topics.map((t) => ({ ...t, groups: subdivide(t) })),
].filter((t) => t.entries.length).map((topic) => {
	const id = 'topic-' + slug(topic.name);
	return { ...topic, id, groups: topic.groups?.map((g) => ({ ...g, id: id + '-' + slug(g.name) })) };
});

/** The other surfaces: the anatomy atlas and other tools. */
export const tools = surfaces.filter((s) => !s.data.diagram).map((s) => ({ id: s.id, title: text(s.data.title), href: `${base}tools/${s.id}` }));

type Entry = (typeof diagrams)[number];
const facet = (title: string, values: (d: Entry) => string[]) => {
	const groups = new Map<string, Entry[]>();
	for (const d of diagrams) for (const v of new Set(values(d))) groups.set(v, [...(groups.get(v) ?? []), d]);
	return { title, id: slug(title), values: [...groups].sort(([a], [b]) => a.localeCompare(b)).map(([name, entries]) => ({ name, id: `${slug(title)}-${slug(name)}`, entries })) };
};

/** The medical index, made from the front matter of the diagrams. */
export const index = [
	facet('Condition', (d) => d.diagram.conditions.map((c) => c.name)),
	facet('ICD-11 code', (d) => d.diagram.icd11.map((c) => `${c.code} ${c.title}`)),
	facet('Specialty', (d) => d.diagram.specialties),
	facet('Body system', (d) => d.diagram.systems),
	facet('Anatomy', (d) => d.parts),
	facet('Stage of care', (d) => d.diagram.stages),
	facet('Patients', (d) => d.diagram.patients),
	facet('Authority', (d) => d.authorities.map((a) => a.name)),
];

export const day = (d: Date) => d.toISOString().slice(0, 10);
export { authorities, documents, licenses };
