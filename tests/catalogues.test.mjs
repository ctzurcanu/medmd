import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import test from 'node:test';
import { checkCatalogues, sourceKey, textFingerprint } from '../src/lib/catalogues.mjs';

const agency = { id: 'board', name: 'Health Board', region: 'Ireland', site: 'https://board.example.org' };
const source = { title: 'Asthma in adults', url: 'https://board.example.org/asthma' };
const document = { ...source, id: 'one', authority: agency.id };
const collection = { title: 'Care pathways', url: agency.site, kind: 'pathways', scope: 'Adult care' };
const catalogue = (guides) => ({
	authority: agency.id, checked: '2026-12-29', collections: [{ ...collection, guides }],
});

test('all catalogues and ingested documents share one duplicate check', () => {
	const load = (name) => JSON.parse(readFileSync(new URL(`../src/data/${name}.json`, import.meta.url), 'utf8'));
	const result = checkCatalogues(load('catalogues'), load('authorities'), load('documents'));
	assert.ok(result.length);
});

test('URL aliases collapse while guide IDs in query strings remain distinct', () => {
	assert.equal(sourceKey('http://www.board.example.org/Asthma/?utm_source=feed#page=2'), sourceKey(source.url));
	assert.equal(sourceKey('https://doi.org/10.1000/ABC'), sourceKey('https://journal.example.org/articles/10.1000%2Fabc.pdf'));
	assert.equal(sourceKey('https://www.ncbi.nlm.nih.gov/pmc/articles/PMC123/'), sourceKey('https://pmc.ncbi.nlm.nih.gov/articles/PMC123/pdf/'));
	assert.equal(sourceKey('https://example.org/?id=1&lang=en'), sourceKey('https://example.org/?lang=en&id=1'));
	assert.notEqual(sourceKey('https://example.org/?id=1'), sourceKey('https://example.org/?id=2'));
});

test('rejects duplicates inside the document register and across datasets', () => {
	assert.throws(() => checkCatalogues([], [agency], [document, { ...document, id: 'two' }]), /Duplicate URL/);
	const alias = { title: 'Another heading', url: source.url + '/?trk=feed' };
	assert.throws(() => checkCatalogues([catalogue([alias])], [agency], [document]), /Duplicate URL/);
	const mirror = { title: 'ASTHMA – in adults', url: 'https://mirror.example.org/other' };
	assert.throws(() => checkCatalogues([catalogue([source, mirror])], [agency], []), /Duplicate title/);
});

test('resolves registered publishers and keeps distinct populations and independent publications', () => {
	const other = { name: 'Health Institute', region: 'Canada', checked: '2026-12-29',
		collections: [{ ...collection, url: 'https://institute.example.org/', guides: [{ ...source, url: 'https://institute.example.org/asthma' }] }] };
	const publishers = checkCatalogues([catalogue([{ title: 'Asthma in children', url: source.url + '-children' }]), other], [agency], [document]);
	assert.deepEqual(publishers.map((p) => p.name), [agency.name, other.name]);
	assert.throws(() => checkCatalogues([catalogue([]), catalogue([])], [agency], []), /Duplicate catalogue/);
	assert.throws(() => checkCatalogues([{ ...other, name: agency.name }], [agency], []), /Duplicate publisher/);
	assert.throws(() => checkCatalogues([catalogue([])], [], []), /Unknown catalogue authority/);
});

test('matches the extracted text across publishers despite line wraps, titles and different URLs', () => {
	const body = 'The first visit and subsequent visits are covered in different sections. '.repeat(5);
	const original = textFingerprint(body + 'Group A ≥ 15');
	const reprint = textFingerprint(body.replaceAll(' ', '\n\t') + 'Group A ≥ 15');
	assert.equal(original, reprint);
	assert.notEqual(original, textFingerprint(body + 'Group A > 15'));
	assert.equal(textFingerprint('Sign in'), undefined);
	const copy = { name: 'Society', region: 'India', checked: '2026-12-30', collections: [{
		...collection, url: 'https://society.example.org/', guides: [
			{ title: 'New title', url: 'https://society.example.org/guide', textHash: reprint },
		],
	}] };
	assert.throws(() => checkCatalogues([copy], [agency], [{ ...document, textHash: original }]), /Duplicate content/);
});

test('a translated edition counts once, stays discoverable and cannot be indexed separately', () => {
	const variant = { title: 'Asma en adultos', url: 'https://example.org/asma', kind: 'translation' };
	const work = { ...source, variants: [variant] };
	const [p] = checkCatalogues([catalogue([work])], [agency], []);
	assert.equal(p.collections[0].guides.length, 1);
	assert.deepEqual(p.collections[0].guides[0].variants, [variant]);
	const separate = { title: 'Spanish edition', url: variant.url + '?utm_medium=email' };
	assert.throws(() => checkCatalogues([catalogue([work, separate])], [agency], []), /Duplicate URL/);
	assert.throws(() => checkCatalogues([catalogue([separate])], [agency], [{ ...document, ...work }]), /Duplicate URL/);
});

test('a PubMed Central record and the journal article share a publication identity', () => {
	const article = { ...document, url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC123/', doi: '10.1234/AbC' };
	const journal = { title: 'Full publication', url: 'https://doi.org/10.1234/abc' };
	assert.throws(() => checkCatalogues([catalogue([journal])], [agency], [article]), /Duplicate URL doi/);
});
