# How to add a clinical diagram to MedMD

Use this guide when adding, translating, updating or consolidating a pathway. Start with one clinical question. Finish with one English Mermaid diagram in its clinical category, with every decision traceable to an authoritative publication that permits adaptation.

If the library already answers the question, improve the existing entry or record the additional source. A search can legitimately produce **zero new diagrams**.

## 1. Identify the recommendation

Write down who the pathway is for, where it applies, what starts it and which decision it helps someone make. Include the age range, relevant exclusions, country, care setting and urgency. Use these details to search in English and in the issuer’s language.

Prefer a current national guideline, public health agency, recognised professional society, specialist network or international guideline panel. For a journal publication, check who developed the recommendations, their methods, the population studied and any stated limits. Distinguish formal guidance from expert consensus and describe uncertainty accurately.

1. Open the original publication at the issuer or journal. Confirm the authors, title, version, publication date, permanent URL and DOI where available.
2. Check for replacements, withdrawals, errata and newer chapter releases. A current chapter can supersede part of an older book. Record which version and section you used.
3. Read the applicable recommendations, tables, footnotes, exceptions and definitions. Inspect the original page when columns, symbols or arrows matter. Check OCR against the image, especially decimals, minus signs and comparison operators.
4. Use directories, abstracts and search results to locate the full guidance. A login screen, placeholder, research protocol or generic evidence-grading explanation cannot support a clinical branch.

## 2. Verify permission for the exact edition

Check the publication’s copyright page or journal licence and the issuer’s terms. Save a link to the grant, its version, conditions and the date checked. Free access, government authorship and inclusion in a repository do not by themselves establish permission.

| Finding | MedMD action |
| --- | --- |
| CC BY | Credit the creators, link the source and licence, and identify the adaptation. |
| CC BY-NC | Also verify that the intended use meets the non-commercial condition. |
| CC BY-SA or CC BY-NC-SA | Preserve the applicable share-alike licence on the diagram. Respect any non-commercial condition. |
| Public domain, government licence or explicit permission | Verify the scope of the grant and follow its attribution, distribution and disclaimer requirements. |
| NoDerivatives, link-only terms, unclear rights or incompatible terms | Do not adapt this edition. Look for an independently licensed alternative. |

See the [Creative Commons licence descriptions](https://creativecommons.org/share-your-work/cclicenses/) and the project’s [licence records](licenses/). Check credits on figures and tables separately. Exclude third-party material outside the grant. Write an original flowchart from permitted recommendations. Include the required credit, source link, licence link, description of changes and any mandatory disclaimer. Check what the page already displays before adding attribution to the Markdown body. Translating protected text or redrawing a restricted figure does not resolve a rights problem.

**When looking for an alternative**, search the clinical question, synonyms and specialist societies. Check the journal article, agency publication and any independently issued guideline. Verify the alternative’s own text and licence. Derive every decision from that source and cite it directly. Do not transfer thresholds, figures or exceptions from a restricted edition. Keep local rules visibly tied to their jurisdiction.

## 3. Deduplicate the publication and the clinical decision

Search [documents](src/data/documents.json), [catalogues](src/data/catalogues.json), [source decisions](review/sources.json), [screening records](review/guide-screening.json) and the [actual diagrams](src/content/surfaces/). Search titles, synonyms, acronyms, original-language names, DOI, article identifiers, author groups and distinctive actions. Include archived records.

| Comparison | What to do |
| --- | --- |
| Same work on another site, translated, republished jointly or available as PDF and HTML | Keep one canonical publication. Add the other URLs to its `variants` with `title`, `url` and the correct `kind` of `translation`, `mirror`, `format` or `setting`. |
| Different publications with equivalent decisions | Keep one diagram. Record the overlap. Add supporting evidence only when the source permits it and supports the actual branch. |
| Similar titles or a shared template, different clinical rules | Compare the branches before merging. Retain genuinely different populations, decisions or settings and name the difference clearly. |
| New edition of an existing pathway | Compare each changed rule. Update the existing diagram when it serves the same purpose. Preserve source history and mark superseded records appropriately. Return changed clinical content to draft. |

For a complete text-bearing PDF, use the same fingerprint function as the catalogue. Run this from the project root with the actual path to the PDF.

```sh
pdftotext -enc UTF-8 guide.pdf - | node --input-type=module -e "import { readFileSync } from 'node:fs'; import { textFingerprint } from './src/lib/catalogues.mjs'; console.log(textFingerprint(readFileSync(0, 'utf8')))"
```

Store a valid result as `textHash`. Never substitute a summary, shared appendix, access form or partial extraction. A screening `tokenHash` serves a different purpose. Different hashes are common across translations and reformatted copies.

**Compare content in a common language.** For each plausible match, put the following side by side in English.

- Entry criteria, age or weight bands, exclusions and clinical setting
- Tests, thresholds, units, inequalities, time windows and prerequisites
- Each possible answer, the action it triggers, escalation and follow-up
- Issuer, edition, recommendation numbers, references and publication lineage

Ignore layout, node IDs, translation choices and repeated boilerplate. Use text overlap, multilingual similarity and shared references to find candidates. No score proves identity or uniqueness. For example, selecting patients to start [incremental haemodialysis](src/content/surfaces/incremental-haemodialysis.md) and [deciding when to intensify it](src/content/surfaces/incremental-dialysis-review.md) are distinct decisions even though both use residual kidney function.

**Worked example.** The Japanese guidance on [gadolinium and kidney risk](src/content/surfaces/gadolinium-kidney-risk.md) was translated and published in the [Japanese Journal of Radiology](https://doi.org/10.1007/s11604-024-01719-9) and [Clinical and Experimental Nephrology](https://doi.org/10.1007/s10157-024-02607-2). Compare the committee, revision date, renal risk groups and exceptions. The articles describe the same recommendations, so the register uses one document ID, `japan-mri-kidney-2024`. The second DOI and repository copies are variants. The diagram appears once under **Kidneys and urinary tract → Kidney function and protection**. Both Radiology and Nephrology appear in its specialty index.

## 4. Translate and model the decision

Keep the original publication title in the register. Write the diagram title, summary, boxes, branch labels, evidence cards, category labels and explanatory notes in English. Prefer an authorised English edition when it is the same version. Compare the English wording back to the original clinical recommendation.

- Preserve the force of each recommendation. “Consider” and “offer” have different meanings. Keep negative recommendations, conditional language, evidence uncertainty and contraindications.
- Check every number twice. Preserve inclusive boundaries, ranges, units, routes, frequency, gestational age and the event from which time is measured. Never silently convert a national threshold into a universal one.
- Put urgent care before routine follow-up when required by the source. Keep parallel actions parallel. A decision without a supported negative branch needs narrower entry criteria or more evidence. Never invent a reassuring outcome.
- Trace a typical case, each exception and values just below, at and above each boundary. Resolve ambiguities before adding the affected branch.

## 5. Register the evidence

1. Reuse the issuer in [authorities.json](src/data/authorities.json). For a new issuer provide `id`, `name`, `short`, `site`, `region`, `licence`, `terms`, `use`, `conditions`, `checked` and any required `disclaimer`. Only `use: "adapt"` supports a diagram. An article-specific grant does not upgrade an entire link-only publisher.
2. Reuse or create the publication in [documents.json](src/data/documents.json). Include a stable `id`, `authority`, original `title`, `short`, canonical HTTPS `url`, `license`, `status`, `checked` and `recommendations`. Add verified `published`, `doi`, `variants`, `textHash` and edition notes as applicable. Omit an unknown publication date. Move an admitted individual link out of the discovery catalogue while retaining its parent collection.
3. Use `found` while investigating, `allowed` once permission is verified and `drafted` when the diagram exists. The document status is separate from the diagram’s clinical review status.
4. Give each recommendation a stable local `id` and concise English `text`. Record the source section, page, table or recommendation number and any stated strength in `grade` or the record notes. Never invent a grade. Reuse an existing recommendation ID when it already supports the same claim.
5. The document and diagram `license` values refer to filenames in [licenses](licenses/) without `.md`. A new licence record needs `name`, `url`, `summary` and `shareAlike`. Check compatibility across every source used in one diagram.

## 6. Create and categorise the surface

Create **one** `src/content/surfaces/<descriptive-english-slug>.md` per distinct decision. Use [hypertension screening](src/content/surfaces/hypertension-screening.md) as a complete example with evidence, anatomy and onward navigation. [Contrast reaction history](src/content/surfaces/contrast-reaction-history.md) illustrates anamnesis.

| Field | How to choose it |
| --- | --- |
| `title`, `diagram.summary` | Name the decision and the population. State scope or setting where it affects interpretation. |
| `diagram.topic` | Choose one existing `TOPICS` value from [content.config.ts](src/content.config.ts) by the main clinical question. |
| Subgroup | For a topic with subgroups, add the slug once under the matching topic in [subtopics.json](src/data/subtopics.json), except for history taking. Reuse the most specific appropriate group. Add a clinically named group only if none fits. |
| `diagram.anamnesis` | For history taking, keep `diagram.topic` and choose the matching `ANAMNESIS` value. Omit the slug from `subtopics.json`. The library places it under Anamnesis automatically. |
| `conditions`, `specialties`, `systems`, `patients` | Use established English labels from comparable diagrams. Conditions are objects with a `name`. Include MeSH or ICD-11 only when verified. |
| `stages` | Select the applicable values from `Prevention`, `Screening`, `Diagnosis`, `Treatment` and `Follow-up`. |
| `status`, `drafted` | Start with `draft` and the actual drafting date in `YYYY-MM-DD` format. |

Use the medical index for additional specialties and patient groups. Keep one navigation home for each diagram. Do not create a “new diagrams” page or organise clinical content by import batch.

Use one fenced `mermaid` flowchart. Aim for about 15 boxes or fewer. Quote node labels, give each node a unique ID starting with a letter, keep one directed edge per line and label each decision outcome. Use short lines and explicit endpoints. Split a large guide only at genuine clinical decision boundaries.

Map **every** node ID to `diagram.boxes`. Use a nonempty list of `document-id/recommendation-id` references for each clinical claim, including actionable start and end nodes. Reserve `none` for purely structural or navigation boxes. Include the text column with a body item, the evidence column and `links: []` when there are no extra links. Add anatomy only when useful and verified. Use `click` links to existing diagram slugs for onward navigation.

For example, the [hypertension screening diagram](src/content/surfaces/hypertension-screening.md) uses `confirm` as a Mermaid node ID. The corresponding front matter entry under `diagram.boxes` is `confirm: [uspstf-htn-2021/confirm]`. The first part identifies the document. The second selects a recommendation within it. The final node `treat` only opens another diagram, so it uses `treat: none`.

## 7. Record the outcome and verify it

Update [review/sources.json](review/sources.json) by canonical URL. Use `drafted` for selected new diagrams, `covered` for an existing decision or `partial` for unfinished coverage. Keep the actual evidence source’s slugs in `diagrams`. Record the reason for a hold or exclusion. Preserve removed source metadata under `archived` and use `relatedDiagrams` for independent coverage. See [the review conventions](DEVELOPMENT.md#source-review). Preserve historical screening counts and update applicable outstanding review counts once.

Run these checks from the project root with dependencies installed.

```sh
node --test tests/*.test.mjs
BASE_PATH=/medmd SITE=https://ctzurcanu.github.io npm run build
node tests/pages.mjs
BASE_PATH=/medmd SITE=https://ctzurcanu.github.io npm run preview
```

- [ ] The tests and build pass. Check [catalogue validation](src/lib/catalogues.mjs), [clinical flow comparisons](tests/diagrams.test.mjs) and [evidence validation](src/lib/library.ts) for failures.
- [ ] At the preview URL under `/medmd/`, the diagram appears once in the expected navigation group and under the correct medical index entries.
- [ ] Inspect light and dark rendering at narrow and wide widths. Check labels, edge directions, branch destinations, every evidence card, onward links, attribution and licence.
- [ ] Compare the rendered branches to the original recommendations again. Verify the source URL opens the intended edition and all English text preserves the original clinical meaning.
- [ ] Leave the diagram as a draft until a clinician has checked every branch. Only then set `status: reviewed` with the actual `reviewedBy` and `reviewedOn`. Use `nextReview` when a review date is known.
