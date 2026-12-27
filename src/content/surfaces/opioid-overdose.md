---
title: 'Opioid overdose'
license: za-ndoh
diagram:
  summary: 'Breathing first, then naloxone.'
  topic: Emergencies and surgery
  status: draft
  drafted: 2026-12-27
  conditions: [{ name: 'Opioid overdose' }]
  specialties: [Emergency medicine, Toxicology]
  systems: [Nervous system, Respiratory system]
  stages: [Treatment]
  patients: [Adults]
  boxes:
    start: [za-poison/op1]
    br: [za-poison/op1]
    w: [za-poison/op1]
    dep: [za-poison/op3]
    lo: [za-poison/op3]
    hi: [za-poison/op2]
    aft: [za-poison/op4]
columns:
  - kind: text
    id: tx
    title: Diagram
    items:
      - { id: body, body: true, title: 'Opioid overdose' }
  - { kind: evidence, id: ev, title: Recommendations }
  - kind: anatomy
    id: an
    title: Anatomy
    items:
      - { id: lungs, label: Lungs, latin: 'pulmones', select: ['TA98PULMONARY:male:whole'], view: front }
links:
  - { from: 'box:br', to: lungs, type: shown-on-body }
---

```mermaid
flowchart TD
  start["Drowsy, small pupils:<br/>open the airway, oxygen"] --> br{"Slow or weak<br/>breathing?"}
  br -->|no| w["Watch closely"]
  br -->|yes| dep{"Dependent on<br/>opioids?"}
  dep -->|yes| lo["Naloxone 0.04–0.1 mg,<br/>then more"]
  dep -->|no| hi["Naloxone 0.4 mg, more every<br/>2–3 minutes, up to 10 mg"]
  lo --> aft["Watch on: naloxone wears off<br/>sooner; infusion if needed"]
  hi --> aft
```

Point at a box to see the recommendation behind it.

The small dose avoids sudden withdrawal. For lasting treatment see [opioid use disorder](../opioid-use-disorder/).
