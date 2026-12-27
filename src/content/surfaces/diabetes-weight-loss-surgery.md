---
title: 'Diabetes around weight-loss surgery'
license: cc-by-nc-4.0
diagram:
  summary: 'What to stop with the liver diet.'
  topic: Metabolism and weight
  status: draft
  drafted: 2026-12-27
  conditions: [{ name: 'Type 2 diabetes' }, { name: 'Obesity' }]
  specialties: [Endocrinology, Surgery, Anaesthesia]
  systems: [Endocrine system, Digestive system]
  stages: [Treatment]
  patients: [Adults]
  boxes:
    start: [jbds-bariatric-2025/a1c]
    ok: [jbds-bariatric-2025/a1c]
    impr: none
    diet: none
    tab: [jbds-bariatric-2025/stop, jbds-bariatric-2025/go]
    ins: [jbds-bariatric-2025/ins, jbds-bariatric-2025/t1]
    glu: [jbds-bariatric-2025/glu]
    after: none
columns:
  - kind: text
    id: tx
    title: Diagram
    items:
      - { id: body, body: true, title: 'Diabetes around weight-loss surgery' }
  - { kind: evidence, id: ev, title: Recommendations }
  - kind: anatomy
    id: an
    title: Anatomy
    items:
      - { id: stomach, label: Stomach, latin: 'gaster', select: ['ZA:Stomach'] }
links:
  - { from: 'box:start', to: stomach, type: shown-on-body }
---

```mermaid
flowchart TD
  start["Weight-loss surgery planned:<br/>HbA1c"] --> ok{"Under 69 mmol/mol<br/>(8.5%)?"}
  ok -->|no| impr["Improve first, if<br/>it can be done"]
  ok -->|yes| diet["Liver diet begins, about<br/>2 weeks before"]
  impr --> diet
  diet --> tab["Stop sulfonylurea and SGLT2<br/>inhibitor; metformin goes on"]
  tab --> ins["Insulin down by 35–50%;<br/>type 1 never stops it"]
  ins --> glu["In hospital: glucose<br/>4–12 mmol/L"]
  glu --> after["After: need falls fast; check often;<br/>eyes, vitamins, yearly HbA1c"]
```

Point at a box to see the recommendation behind it.

Two weeks and the care afterwards are general knowledge.
