---
title: 'Lichen sclerosus'
license: cc-by-4.0
diagram:
  summary: 'White, itchy skin of the genitals.'
  topic: Skin and allergy
  status: draft
  drafted: 2026-12-28
  conditions: [{ name: 'Lichen sclerosus' }]
  specialties: [Dermatology, Gynaecology, Urology]
  systems: [Skin, Reproductive system]
  stages: [Diagnosis, Treatment]
  patients: [Adults, Children]
  boxes:
    start: [ls-2026/ch]
    sus: [ls-2026/bio]
    bio: [ls-2026/bio]
    oint: [ls-2026/ster, ls-2026/oint, ls-2026/dose]
    ok: none
    no1: [ls-2026/bio, ls-2026/cal]
    fore: [ls-2026/circ]
    circ: [ls-2026/circ]
    keep: [ls-2026/dose, ls-2026/fu]
columns:
  - kind: text
    id: tx
    title: Diagram
    items:
      - { id: body, body: true, title: 'Lichen sclerosus' }
  - { kind: evidence, id: ev, title: Recommendations }
links: []
---

```mermaid
flowchart TD
  start["White patches, itching, tears, or<br/>a foreskin that became tight"] --> sus{"Lump, ulcer that stays,<br/>or unsure?"}
  sus -->|yes| bio["Biopsy"]
  sus -->|no| oint["Very strong steroid ointment daily for<br/>3 months, then less often"]
  bio --> oint
  oint --> ok{"Better?"}
  ok -->|yes| keep["Go on once or twice a week; check<br/>every 3–6, later 12 months"]
  ok -->|no| no1["Used correctly? Biopsy;<br/>tacrolimus as second choice"]
  no1 --> fore{"Tight foreskin<br/>remains?"}
  fore -->|yes| circ["Circumcision; examine<br/>the tissue"]
  fore -->|no| keep
```

Point at a box to see the recommendation behind it.

How often to use it later is partly general knowledge. A small number develop cancer: show any new lump or ulcer at once.
