---
title: 'Lacunar stroke'
license: cc-by-nc-4.0
diagram:
  summary: 'Treatment in the first hours and prevention afterwards.'
  topic: Brain and nerves
  status: draft
  drafted: 2026-12-27
  conditions: [{ name: 'Lacunar stroke' }]
  specialties: [Neurology, General practice]
  systems: [Nervous system, Cardiovascular system]
  stages: [Treatment, Prevention]
  patients: [Adults]
  boxes:
    start: none
    ivt: [eso-lacunar-2024/ivt]
    yes: [eso-lacunar-2024/ivt, eso-lacunar-2024/bpivt]
    no: [eso-lacunar-2024/bp]
    both: [eso-lacunar-2024/noh]
    af: [eso-lacunar-2024/af]
    anti: [eso-lacunar-2024/af]
    apt: [eso-lacunar-2024/apt]
    prev: [eso-lacunar-2024/aht, eso-lacunar-2024/lip, eso-lacunar-2024/life]
columns:
  - kind: text
    id: tx
    title: Diagram
    items:
      - { id: body, body: true, title: 'Lacunar stroke' }
  - { kind: evidence, id: ev, title: Recommendations }
  - kind: anatomy
    id: an
    title: Anatomy
    items:
      - { id: brain, label: Brain, latin: 'encephalon', select: ['ZA:collection:Brain'], view: side }
links:
  - { from: 'box:start', to: brain, type: shown-on-body }
---

```mermaid
flowchart TD
  start["Suspected acute<br/>lacunar stroke"] --> ivt{"Suitable for<br/>thrombolysis?"}
  ivt -->|yes| yes["Alteplase; pressure below<br/>185/110, then 180/105"]
  ivt -->|no| no["Leave blood pressure alone<br/>below 220/110"]
  yes --> both["No heparin and no<br/>glyceryl trinitrate"]
  no --> both
  both --> af{"Atrial fibrillation?"}
  af -->|yes| anti["Anticoagulant"]
  af -->|no| apt["Aspirin or clopidogrel,<br/>long term"]
  anti --> prev["Blood pressure near 130/80,<br/>cholesterol lowering,<br/>healthy lifestyle"]
  apt --> prev
```

Point at a box to see the recommendation behind it.

Many patients receive aspirin and clopidogrel together for the first weeks. The guideline says the evidence for this in lacunar stroke is low.
