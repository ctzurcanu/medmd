---
title: 'RSV in babies'
license: cc-by-4.0
diagram:
  summary: 'Who needs hospital, and how to prevent it.'
  topic: Children and adolescents
  status: draft
  drafted: 2026-12-27
  conditions: [{ name: 'Respiratory syncytial virus infection' }]
  specialties: [Paediatrics, Infectious diseases]
  systems: [Respiratory system]
  stages: [Prevention, Treatment]
  patients: [Children]
  boxes:
    start: none
    dang: [rsv-2023/high]
    hosp: [rsv-2023/ox]
    sev: [rsv-2023/hfnc]
    icu: [rsv-2023/hfnc]
    tube: [rsv-2023/feed]
    risk: [rsv-2023/high]
    see: [rsv-2023/high]
    home: [rsv-2023/supp, rsv-2023/feed, rsv-2023/nobd]
    prev: [rsv-2023/nirs, rsv-2023/hyg]
columns:
  - kind: text
    id: tx
    title: Diagram
    items:
      - { id: body, body: true, title: 'RSV in babies' }
  - { kind: evidence, id: ev, title: Recommendations }
  - kind: anatomy
    id: an
    title: Anatomy
    items:
      - { id: lungs, label: Lungs, latin: 'pulmones', select: ['TA98PULMONARY:male:whole'], view: front }
links:
  - { from: 'box:start', to: lungs, type: shown-on-body }
---

```mermaid
flowchart TD
  start["Baby with a cold, cough,<br/>fast breathing in winter"] --> dang{"Pauses in breathing, blue, chest<br/>drawing in, drinks under half?"}
  dang -->|yes| hosp["Hospital: oxygen<br/>under 90–92%"]
  hosp --> sev{"Tired or<br/>pauses?"}
  sev -->|yes| icu["High-flow oxygen or<br/>help with breathing"]
  sev -->|no| tube["Small feeds, or<br/>a stomach tube"]
  dang -->|no| risk{"Under 3 months, born early,<br/>heart or lung disease?"}
  risk -->|yes| see["See a doctor<br/>today"]
  risk -->|no| home["Clear the nose, small feeds often;<br/>no antibiotics, no inhaler"]
  home --> prev["Before the season: nirsevimab, or<br/>vaccine for the mother; wash hands"]
```

Point at a box to see the recommendation behind it.

Danger signs, limits for age and the vaccine in pregnancy are general knowledge. See also [bronchiolitis](../bronchiolitis/).
