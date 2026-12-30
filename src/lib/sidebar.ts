import { createHash } from 'node:crypto';
import { base, index, tree } from './library';

// Only publish labels and destinations. The full entries also contain the clinical evidence.
export type SidebarLists = Record<string, { href: string; title: string }[]>;
const lists: SidebarLists = {};
for (const topic of tree) {
	for (const group of topic.groups ?? [topic]) {
		if (lists[group.id]) throw new Error(`Duplicate sidebar group ${group.id}`);
		lists[group.id] = group.entries.map(({ href, title }) => ({ href, title }));
	}
}
for (const facet of index) {
	lists[facet.id] = facet.values.map(({ id, name }) => ({ href: `${base}medical-index#${id}`, title: name }));
}

export const sidebarJSON = JSON.stringify(lists);
export const version = createHash('sha256').update(sidebarJSON).digest('hex').slice(0, 16);
export const sidebarURL = `${base}sidebar/${version}.json`;
