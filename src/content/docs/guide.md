---
title: Adding a diagram
---

One `.md` file in `src/content/surfaces/` is one diagram. Copy `hypertension-screening.md` to begin. The build stops, and says why, when something below is missing.

1. **Check the licence.** The organisation must be in `src/data/authorities.json` with `"use": "adapt"`. With `"use": "link"` its guidelines can only be linked to. For guidelines published as journal articles, the licence of the article itself decides: CC BY, BY-NC and BY-NC-SA allow a diagram, a licence with ND does not.
2. **Record the document** in `src/data/documents.json`: its version, `license` and recommendations, each with an `id`. Status goes from `found` to `allowed`, `drafted` and `reviewed`; `superseded` puts a warning on its diagrams.
3. **Name the licence of the diagram** with `license:`, the name of a file in `licenses/`. A diagram made from a share-alike document (WHO) must keep the licence of the document. For a new licence, add its file.
4. **Draw** the flowchart in a `mermaid` block, with about 15 boxes at most. `click treat "/diagrams/<file name>"` makes a box open another diagram.
5. **Name the source of every box** under `diagram.boxes`: `confirm: [uspstf-htn-2021/confirm]`, or `none` for a start, an end or a link.
6. **Fill in the categories** (`topic`, `conditions`, `specialties`, `systems`, `stages`, `patients`). The medical index is made from them, and `topic` is the heading in the list of diagrams (`TOPICS` in `src/content.config.ts`). A diagram about taking a history also gets `anamnesis:` with one of the categories in `ANAMNESIS`: it is then listed under Anamnesis instead of under its topic.
7. **Join boxes to anatomy** under `links`: `{ from: 'box:risk', to: kidneys, type: shown-on-body }`. The parts are listed in the `anatomy` column, with ids from [Human Atlas](https://ctzurcanu.github.io/human-atlas/).
8. **Review.** After a clinician has checked every box against its source, set `status: reviewed`, `reviewedBy` and `reviewedOn`.

Use English for diagram titles, labels, notes and evidence cards. Keep the original publication title in its source record. When a topic has subgroups in `src/data/subtopics.json`, add the diagram’s filename without `.md` to the most relevant subgroup. The medical index can list the diagram under several conditions and specialties.
