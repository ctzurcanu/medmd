---
title: 'Melasma: brown patches on the face'
license: cc-by-nc-4.0
diagram:
  summary: 'Sun protection first, always.'
  topic: Skin and allergy
  status: draft
  drafted: 2026-12-27
  conditions: [{ name: 'Melasma' }]
  specialties: [Dermatology]
  systems: [Skin]
  stages: [Treatment]
  patients: [Adults]
  boxes:
    start: none
    sun: [latam-melasma-2025/sun]
    sev: none
    top: [latam-melasma-2025/top]
    add: [latam-melasma-2025/sev, latam-melasma-2025/peel]
    rev: [latam-melasma-2025/rev]
    keep: [latam-melasma-2025/sun]
    up: [latam-melasma-2025/add, latam-melasma-2025/peel]
columns:
  - kind: text
    id: tx
    title: Diagram
    items:
      - { id: body, body: true, title: 'Melasma: brown patches on the face' }
  - { kind: evidence, id: ev, title: Recommendations }
links: []
---

```mermaid
flowchart TD
  start["Brown patches on cheeks,<br/>forehead, upper lip"] --> sun["Tinted sunscreen with iron oxide,<br/>every day, for good"]
  sun --> sev{"Moderate<br/>or severe?"}
  sev -->|no| top["Lightening<br/>cream"]
  sev -->|yes| add["Cream with tranexamic acid<br/>by mouth; gentle procedures"]
  top --> rev{"Over 30% better after<br/>6–8 weeks?"}
  add --> rev
  rev -->|yes| keep["Go on, then gentler<br/>long-term care"]
  rev -->|no| up["Add tranexamic acid or change;<br/>no deep peels"]
```

Point at a box to see the recommendation behind it.

No tranexamic acid with a history of blood clots or in pregnancy; hydroquinone only for some months. Both are general knowledge.
