import { defineCollection, reference } from 'astro:content';
import { file, glob } from 'astro/loaders';
import { z } from 'astro/zod';
import { docsLoader } from '@astrojs/starlight/loaders';
import { docsSchema } from '@astrojs/starlight/schema';

/** A string, or one string per language: { "en": "...", "ro": "..." } */
const localized = z.union([z.string(), z.record(z.string(), z.string())]);
const textColumn = z.object({
	kind: z.literal('text'),
	id: z.string(),
	title: localized,
	// The body of this surface's own Markdown file.
	items: z.array(z.object({ id: z.string(), body: z.literal(true), title: localized.optional() })),
});

const timeItem = z.object({
	id: z.string(),
	label: localized,
	// "45", "45-04", "45-04-01", "45-04-01T10:30:15"; each part after the year is optional.
	// Negative years are BC. Without `end`, the item lasts the period `start` names.
	start: z.union([z.string(), z.number()]),
	end: z.union([z.string(), z.number()]).optional(),
	// Human-readable date shown on hover, e.g. "spring AD 45".
	when: localized.optional(),
});

const timeColumn = z.object({
	kind: z.literal('time'),
	id: z.string(),
	title: localized,
	// "relative": start/end are plain numbers counted in `unit` (e.g. Day 1, Year 130 from creation).
	scale: z.enum(['calendar', 'relative']).default('calendar'),
	unit: localized.optional(),
	items: z.array(timeItem),
	// Optional: separate timelines stacked one after another (e.g. one per chapter), each with its own scale.
	groups: z
		.array(
			z.object({
				id: z.string(),
				title: localized,
				chapter: z.number().optional(),
				// Id of the text item this timeline starts level with (default: the first item of its chapter).
				at: z.string().optional(),
				scale: z.enum(['calendar', 'relative']).default('calendar'),
				unit: localized.optional(),
				items: z.array(timeItem),
			}),
		)
		.optional(),
});

/**
 * Images (e.g. photos of manuscript fragments) with boxed regions that links can join to words.
 * src: a path under public/ (e.g. "texts/p52/recto.jpg") or a full address (https://…); box: [left, top, width, height] as fractions of the image;
 * point: [left, top], where links to the region end (without it, at the edge of the box).
 */
const imageColumn = z.object({
	kind: z.literal('image'),
	id: z.string(),
	title: localized,
	// 2: as wide as two text columns.
	span: z.number().int().min(1).max(2).default(1),
	// false: the boxes of the regions are not drawn.
	boxes: z.boolean().default(true),
	items: z.array(
		z.object({
			id: z.string(),
			src: z.string(),
			caption: localized.optional(),
			credit: z.string().optional(),
			// Width and height in pixels: keeps the picture's room before it loads. Needed for long rows of pictures.
			size: z.tuple([z.number().positive(), z.number().positive()]).optional(),
			// Id of a Markdown mark: the picture stays level with it, without a line. Its text begins there.
			at: z.string().optional(),
			regions: z
				.array(z.object({ id: z.string(), box: z.tuple([z.number(), z.number(), z.number(), z.number()]), label: localized.optional(), point: z.tuple([z.number(), z.number()]).optional() }))
				.default([]),
		}),
	),
});

/** The 3D model of the body from Human Atlas (src/lib/atlas.ts), two text columns wide, and the parts that links can join to words. */
const anatomyColumn = z.object({
	kind: z.literal('anatomy'),
	id: z.string(),
	title: localized,
	model: z.string().default('male-ta98'),
	// true: only the parts in `items`, without the rest of the body; all of them until one is chosen.
	isolate: z.boolean().default(false),
	// What the model's own toolbar offers: model, search, sections, systems, details, open, study, camera, explode, download.
	controls: z.array(z.string()).default(['model', 'search', 'sections', 'systems', 'open']),
	items: z.array(
		z.object({
			id: z.string(),
			label: localized,
			latin: z.string().optional(),
			// Ids of Human Atlas: `select` in the address of its page when the part is chosen there.
			select: z.array(z.string()).min(1),
			view: z.enum(['three-quarter', 'front', 'back', 'side', 'right', 'superior', 'inferior']).default('three-quarter'),
			// Systems drawn faintly around the part.
			around: z.array(z.string()).default(['skeletal']),
			// Needed for parts of the skin, which are hidden otherwise.
			skin: z.boolean().default(false),
			// Hides what lies below a level of the part (above it with `flip`), from 0 at its bottom to 1 at its top.
			cut: z.object({ plane: z.enum(['axial', 'sagittal', 'coronal']), at: z.number().min(0).max(1), flip: z.boolean().default(false) }).optional(),
		}),
	),
});

/** The recommendations that the boxes of a diagram name. Its cards are made from src/data/documents.json. */
const evidenceColumn = z.object({
	kind: z.literal('evidence'),
	id: z.string(),
	title: localized.default('Recommendations'),
	items: z.array(z.never()).default([]),
});

/** The headings of the list of diagrams, in the order in which they are shown. Each diagram has one. */
export const TOPICS = [
	'Heart and circulation',
	'Lungs and breathing',
	'Digestive system',
	'Kidneys and urinary tract',
	'Hormones',
	'Metabolism and weight',
	'Blood',
	'Cancer',
	'Infections',
	'Emergencies and surgery',
	'Brain and nerves',
	'Eyes, ears, nose and teeth',
	'Skin and allergy',
	'Sexual health',
	'Pregnancy and newborn',
	'Children and adolescents',
	'Mental health and substance use',
	'Bones, joints and pain',
	'Pharmacogenetics',
] as const;

/** The categories of "Anamnesis", the part of the list for history taking: what to ask, and what the answers mean. */
export const ANAMNESIS = [
	'How to take a history',
	'Asking about a symptom',
	'Warning signs',
	'Medicines and allergies',
	'Family history',
	'Habits, home, work and travel',
	'Mental health questions',
	'Sexual and reproductive history',
	'Children and adolescents',
	'Older people',
	'Before surgery',
] as const;

/** What makes a surface a guideline diagram: how it is indexed, reviewed and traced to its sources. */
const diagram = z.object({
	summary: z.string(),
	topic: z.enum(TOPICS),
	// For a diagram about taking a history: its category under "Anamnesis", where it is listed instead of under its topic.
	anamnesis: z.enum(ANAMNESIS).optional(),
	status: z.enum(['draft', 'reviewed']).default('draft'),
	drafted: z.coerce.date(),
	reviewedBy: z.string().optional(),
	reviewedOn: z.coerce.date().optional(),
	nextReview: z.coerce.date().optional(),
	// Categories of the medical index.
	conditions: z.array(z.object({ name: z.string(), mesh: z.string().regex(/^D\d+$/).optional() })).min(1),
	icd11: z.array(z.object({ code: z.string(), title: z.string() })).default([]),
	specialties: z.array(z.string()).min(1),
	systems: z.array(z.string()).min(1),
	stages: z.array(z.enum(['Prevention', 'Screening', 'Diagnosis', 'Treatment', 'Follow-up'])).min(1),
	patients: z.array(z.string()).min(1),
	// Every box of the flowchart: "none" (a start, an end or a link), or the recommendations it comes from ("<document>/<number>").
	boxes: z.record(z.string(), z.union([z.literal('none'), z.array(z.string()).min(1)])),
}).refine((d) => d.status === 'draft' || (d.reviewedBy && d.reviewedOn), 'a reviewed diagram needs reviewedBy and reviewedOn');

export const collections = {
	/** The licences of the content, one file each. Every document and every surface names one. */
	licenses: defineCollection({
		loader: glob({ pattern: '*.md', base: './licenses', generateId: ({ entry }) => entry.replace(/\.md$/, '') }),
		schema: z.object({
			name: z.string(),
			url: z.url(),
			summary: z.string(),
			// true: what is made from it must have the same licence.
			shareAlike: z.boolean(),
		}),
	}),

	/** Organisations whose guidelines are followed, and what their terms allow. */
	authorities: defineCollection({
		loader: file('./src/data/authorities.json'),
		schema: z.object({
			name: z.string(),
			short: z.string(),
			site: z.url(),
			region: z.string(),
			licence: z.string(),
			terms: z.url(),
			// adapt: diagrams may be made from it; link: only links to it.
			use: z.enum(['adapt', 'link']),
			conditions: z.string(),
			/** Shown under each diagram made from its documents. */
			disclaimer: z.string().optional(),
			checked: z.coerce.date(),
		}),
	}),

	/** Guideline documents: what was found, and what was taken in already. */
	documents: defineCollection({
		loader: file('./src/data/documents.json'),
		schema: z.object({
			authority: z.string(),
			title: z.string(),
			short: z.string(),
			url: z.url(),
			variants: z.array(z.object({ kind: z.enum(['translation', 'mirror', 'format', 'setting']), title: z.string(), url: z.url() })).optional(),
			// Left out when the document gives no date.
			published: z.coerce.date().optional(),
			license: reference('licenses'),
			status: z.enum(['found', 'allowed', 'drafted', 'reviewed', 'superseded']),
			checked: z.coerce.date(),
			note: z.string().optional(),
			// In this site's own words, except where in quotation marks.
			recommendations: z.array(z.object({ id: z.string(), text: z.string(), grade: z.string().optional() })).default([]),
		}),
	}),

	docs: defineCollection({ loader: docsLoader(), schema: docsSchema() }),

	/** Semantic relationship types used to group links. */
	relations: defineCollection({
		loader: file('./src/data/relations.json'),
		// Relation types form a tree: entries with `parent` are leaves used by links,
		// entries without `color` are groups.
		schema: z.object({
			label: localized,
			parent: z.string().optional(),
			/** What the link is called when seen from the end it points to: "quoted in". */
			inverse: localized.optional(),
			color: z.string().optional(),
			directional: z.boolean().default(true),
		}),
	}),

	/** A study surface: columns of content plus typed links between their items. */
	surfaces: defineCollection({
		// .json, or .md: front matter = the surface, body = the text of a `{ body: true }` item, with `[words]{#id}` marks
		loader: glob({ pattern: '**/*.{json,md}', base: './src/content/surfaces' }),
		schema: z.object({
			title: localized,
			/** Every page has a licence of its own: a file in licenses/. */
			license: reference('licenses'),
			diagram: diagram.optional(),
			columns: z.array(z.discriminatedUnion('kind', [textColumn, evidenceColumn, imageColumn, timeColumn, anatomyColumn])).min(1),
			links: z.array(
				z.object({ from: z.string(), to: z.string(), type: z.string(), note: localized.optional() }),
			),
		}),
	}),
};
