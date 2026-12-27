---
title: 'Irritable bowel syndrome'
license: cc-by-nc-4.0
diagram:
  summary: 'A positive diagnosis, diet, and treatment by type.'
  topic: Digestive system
  status: draft
  drafted: 2026-12-27
  conditions: [{ name: 'Irritable bowel syndrome' }]
  specialties: [General practice, Gastroenterology]
  systems: [Digestive system]
  stages: [Diagnosis, Treatment]
  patients: [Adults]
  boxes:
    start: [ksnm-ibs-2025/dx]
    al: [ksnm-ibs-2025/col, ksnm-ibs-2025/lab]
    inv: [ksnm-ibs-2025/col, ksnm-ibs-2025/lab]
    base: [ksnm-ibs-2025/diet, ksnm-ibs-2025/ex, ksnm-ibs-2025/spas, ksnm-ibs-2025/pro]
    type: none
    c: [ksnm-ibs-2025/c]
    d: [ksnm-ibs-2025/d]
    ok: none
    ref: [ksnm-ibs-2025/refr]
    go: [ksnm-ibs-2025/diet]
columns:
  - kind: text
    id: tx
    title: Diagram
    items:
      - { id: body, body: true, title: 'Irritable bowel syndrome' }
  - { kind: evidence, id: ev, title: Recommendations }
  - kind: anatomy
    id: an
    title: Anatomy
    items:
      - { id: large-intestine, label: Large intestine, latin: 'intestinum crassum', select: ['HA:large-intestine'], view: front }
links:
  - { from: 'box:start', to: large-intestine, type: shown-on-body }
---

```mermaid
flowchart TD
  start["Repeated abdominal pain with a<br/>change in bowel habit"] --> al{"Alarm signs or bowel<br/>screening due?"}
  al -->|yes| inv["Blood tests, calprotectin,<br/>colonoscopy"]
  al -->|no| base["Low FODMAP diet, soluble fibre,<br/>exercise, antispasmodic"]
  inv -->|no other disease| base
  base --> type{"Type?"}
  type -->|constipation| c["PEG laxative, then<br/>5-HT4 agonist"]
  type -->|diarrhoea| d["Loperamide, 5-HT3 antagonist<br/>or rifaximin"]
  c --> ok{"Relief?"}
  d --> ok
  ok -->|yes| go["Continue"]
  ok -->|no| ref["Specialised, multidisciplinary<br/>care"]
```

Point at a box to see the recommendation behind it.

Alarm signs include bleeding, diarrhoea at night, weight loss, anaemia and a family history of bowel cancer. Insoluble fibre does not help.
