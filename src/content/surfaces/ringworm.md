---
title: 'Ringworm of body and groin'
license: cc-by-4.0
diagram:
  summary: 'Cream or tablets, and why it returns.'
  topic: Skin and allergy
  status: draft
  drafted: 2026-12-27
  conditions: [{ name: 'Ringworm' }]
  specialties: [Dermatology, General practice]
  systems: [Skin, Immune system]
  stages: [Diagnosis, Treatment]
  patients: [Adults]
  boxes:
    start: [ectoderm-2018/koh]
    ster: [ectoderm-2018/ster]
    stop: [ectoderm-2018/ster]
    first: [ectoderm-2018/top, ectoderm-2018/sys]
    cre: [ectoderm-2018/top, ectoderm-2018/preg]
    tab: [ectoderm-2018/sys]
    ret: [ectoderm-2018/dose]
    dose: [ectoderm-2018/dose, ectoderm-2018/koh]
    ok: none
columns:
  - kind: text
    id: tx
    title: Diagram
    items:
      - { id: body, body: true, title: 'Ringworm of body and groin' }
  - { kind: evidence, id: ev, title: Recommendations }
links: []
---

```mermaid
flowchart TD
  start["Itchy ring with a scaly edge:<br/>scraping"] --> ster{"Steroid cream<br/>used?"}
  ster -->|yes| stop["Stop it; itraconazole"]
  ster -->|no| first{"First time and<br/>in one place?"}
  first -->|yes| cre["Antifungal cream until 2 weeks<br/>after it has cleared"]
  first -->|no| tab["Tablet and cream"]
  stop --> ret{"Comes back?"}
  cre --> ret
  tab --> ret
  ret -->|yes| dose["Culture; higher dose;<br/>treat the family"]
  ret -->|no| ok["Done"]
```

Point at a box to see the recommendation behind it.

In pregnancy only creams are used. The advice about the family is general knowledge.
