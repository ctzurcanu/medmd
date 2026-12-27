---
title: 'Fever fit in a child'
license: za-ndoh
diagram:
  summary: 'Exclude meningitis, then reassure.'
  topic: Children and adolescents
  status: draft
  drafted: 2026-12-27
  conditions: [{ name: 'Febrile seizure' }]
  specialties: [Paediatrics, General practice, Emergency medicine]
  systems: [Nervous system]
  stages: [Diagnosis, Treatment]
  patients: [Children]
  boxes:
    start: [za-phc-cns/f1]
    long: [za-phc-cns/f6]
    mid: [za-phc-cns/f6]
    men: [za-phc-cns/f2]
    lp: [za-phc-cns/f2]
    sim: [za-phc-cns/f1, za-phc-cns/f5]
    ref: [za-phc-cns/f5]
    home: [za-phc-cns/f3, za-phc-cns/f4]
columns:
  - kind: text
    id: tx
    title: Diagram
    items:
      - { id: body, body: true, title: 'Fever fit in a child' }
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
  start["Fit with fever: place the<br/>child on the side"] --> long{"Over 5 minutes?"}
  long -->|yes| mid["Midazolam or<br/>diazepam"]
  long -->|no| men{"Signs of meningitis, or<br/>slow to wake up?"}
  mid --> men
  men -->|yes| lp["Hospital: antibiotics,<br/>lumbar puncture"]
  men -->|no| sim{"First fit, under 6 months, over<br/>6 years, or one side only?"}
  sim -->|yes| ref["Refer"]
  sim -->|no| home["Fluids, paracetamol for comfort,<br/>explain to parents"]
```

Point at a box to see the recommendation behind it.

Paracetamol does not prevent fits, and daily medicine is not needed. See [long seizure](../long-seizure/) and [fever in children](../fever-children/).
