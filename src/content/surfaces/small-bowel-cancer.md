---
title: 'Cancer of the small intestine'
license: nci-text
diagram:
  summary: 'Rare; surgery is the main treatment.'
  topic: Cancer
  status: draft
  drafted: 2026-12-27
  conditions: [{ name: 'Small intestine cancer' }]
  specialties: [Oncology, Gastroenterology]
  systems: [Digestive system]
  stages: [Treatment]
  patients: [Adults]
  boxes:
    start: none
    far: none
    cut: [nci-small-bowel/a]
    op: [nci-small-bowel/a]
    by: [nci-small-bowel/b]
    rel: [nci-small-bowel/c]
columns:
  - kind: text
    id: tx
    title: Diagram
    items:
      - { id: body, body: true, title: 'Cancer of the small intestine' }
  - { kind: evidence, id: ev, title: Recommendations }
  - kind: anatomy
    id: an
    title: Anatomy
    items:
      - { id: small-intestine, label: Small intestine, latin: 'intestinum tenue', select: ['ZA:Duodenum', 'ZA:Jejunum', 'LOCAL:male:small_intestine_illium'], view: front }
links:
  - { from: 'box:start', to: small-intestine, type: shown-on-body }
---

```mermaid
flowchart TD
  start["Hidden bleeding, pain or<br/>blockage: CT, capsule, biopsy"] --> far{"Spread?"}
  far -->|no| cut{"Can it be<br/>removed?"}
  cut -->|yes| op["Surgery"]
  cut -->|no| by["Bypass the blockage;<br/>radiation for relief"]
  far -->|yes| rel["Ask for a trial; treatment<br/>for relief"]
  op -->|it returns| rel
```

Point at a box to see the recommendation behind it.

The options are lists, not a ranking: a cancer team chooses with the patient. The first box is general knowledge. For other tumours of the bowel wall see [GIST](../gist/).
