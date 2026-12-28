---
title: 'Lipoedema'
license: cc-by-4.0
diagram:
  summary: 'Painful fat on both legs that spares the feet.'
  topic: Skin and allergy
  status: draft
  drafted: 2026-12-28
  conditions: [{ name: 'Lipedema' }]
  specialties: [Vascular surgery, Dermatology, General practice]
  systems: [Skin, Cardiovascular system]
  stages: [Diagnosis, Treatment]
  patients: [Women]
  boxes:
    start: none
    foot: none
    oth: none
    pain: none
    over: [lwa-2026/wt]
    lip: [lwa-2026/cons]
    do: [lwa-2026/cons, lwa-2026/water]
    wt: [lwa-2026/wt, lwa-2026/diet]
    still: none
    surg: none
columns:
  - kind: text
    id: tx
    title: Diagram
    items:
      - { id: body, body: true, title: 'Lipoedema' }
  - { kind: evidence, id: ev, title: Recommendations }
links: []
---

```mermaid
flowchart TD
  start["Both legs (or arms) thick and<br/>out of proportion"] --> foot{"Feet swollen too,<br/>or one side only?"}
  foot -->|yes| oth["Lymphoedema, veins,<br/>heart, kidneys?"]
  foot -->|no| pain{"Pain, tender to touch,<br/>bruises easily?"}
  pain -->|no| over["Overweight or<br/>body shape"]
  pain -->|yes| lip["Lipoedema: explain,<br/>it is not your fault"]
  lip --> do["Compression, movement,<br/>best in water"]
  lip --> wt["Overweight: lower it for health; the legs<br/>change little, pain often does"]
  do --> still{"Still much pain after<br/>6–12 months?"}
  wt --> still
  still -->|yes| surg["Talk about liposuction<br/>in a trained centre"]
```

Point at a box to see the recommendation behind it.

How to recognise it, the 6–12 months and liposuction are general knowledge. See also [lymphoedema](../lymphoedema/).
