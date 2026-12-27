---
title: 'Heart failure with preserved ejection fraction'
license: cc-by-nc-4.0
diagram:
  summary: 'What helps when the heart still pumps well.'
  topic: Heart and circulation
  status: draft
  drafted: 2026-12-27
  conditions: [{ name: 'Heart failure' }]
  specialties: [Cardiology, General practice]
  systems: [Cardiovascular system]
  stages: [Treatment]
  patients: [Adults]
  boxes:
    start: none
    com: [kshf-2023-treatment/pcom]
    sglt: [kshf-2023-treatment/psglt]
    fluid: none
    diu: [kshf-2023-treatment/diu]
    add: [kshf-2023-treatment/parni]
    team: [kshf-2023-treatment/team]
columns:
  - kind: text
    id: tx
    title: Diagram
    items:
      - { id: body, body: true, title: 'Heart failure with preserved ejection fraction' }
  - { kind: evidence, id: ev, title: Recommendations }
  - kind: anatomy
    id: an
    title: Anatomy
    items:
      - { id: heart, label: Heart, latin: 'cor', select: ['TA98HEART:male:whole'] }
links:
  - { from: 'box:start', to: heart, type: shown-on-body }
---

```mermaid
flowchart TD
  start["Heart failure with<br/>preserved ejection fraction"] --> com["Find and treat high blood pressure,<br/>atrial fibrillation, diabetes<br/>and kidney disease"]
  com --> sglt["SGLT2 inhibitor"]
  sglt --> fluid{"Congestion?"}
  fluid -->|yes| diu["Diuretic"]
  fluid -->|no| add["ARNI or MRA<br/>can be useful"]
  diu --> add
  add --> team["Self-care and<br/>team follow-up"]
```

Point at a box to see the recommendation behind it.

Diagnosis is in [is it heart failure?](../heart-failure-diagnosis/).
