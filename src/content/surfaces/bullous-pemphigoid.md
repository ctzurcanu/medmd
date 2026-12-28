---
title: 'Bullous pemphigoid'
license: cc-by-nc-4.0
diagram:
  summary: 'Itching and tense blisters in older people.'
  topic: Skin and allergy
  status: draft
  drafted: 2026-12-28
  conditions: [{ name: 'Bullous pemphigoid' }]
  specialties: [Dermatology]
  systems: [Skin, Immune system]
  stages: [Diagnosis, Treatment]
  patients: [Older people]
  boxes:
    start: [ca-bp-2025/think]
    mouth: none
    now: none
    bio: [ca-bp-2025/dif]
    med: none
    can: [ca-bp-2025/clob]
    clob: [ca-bp-2025/clob]
    pred: [ca-bp-2025/pred]
    spar: [ca-bp-2025/dup, ca-bp-2025/dox]
    rem: none
columns:
  - kind: text
    id: tx
    title: Diagram
    items:
      - { id: body, body: true, title: 'Bullous pemphigoid' }
  - { kind: evidence, id: ev, title: Recommendations }
links: []
---

```mermaid
flowchart TD
  start["Over 70, itching for weeks,<br/>tense blisters"] --> mouth{"Sores in the mouth or eyes,<br/>fever, large raw areas?"}
  mouth -->|yes| now["Hospital: other<br/>blister diseases"]
  mouth -->|no| bio["Two biopsies, one for<br/>immunofluorescence; blood antibodies"]
  bio --> med["New medicine? For example gliptins:<br/>change it"]
  med --> can{"Can cream be put on<br/>the whole skin?"}
  can -->|yes| clob["Clobetasol cream<br/>daily"]
  can -->|no| pred["Prednisone<br/>0.5–1 mg/kg"]
  clob --> spar["Not enough, or steroid too long:<br/>dupilumab; perhaps doxycycline"]
  pred --> spar
  spar --> rem["When quiet: lower slowly;<br/>protect bones, watch sugar"]
```

Point at a box to see the recommendation behind it.

Warning signs, gliptins and the last box are general knowledge.
