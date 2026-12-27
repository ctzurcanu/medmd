---
title: 'Heart failure with reduced ejection fraction'
license: cc-by-nc-4.0
diagram:
  summary: 'The four medicines, then what to add.'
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
    four: [kshf-2023-treatment/arni, kshf-2023-treatment/arb, kshf-2023-treatment/bb, kshf-2023-treatment/mra, kshf-2023-treatment/sglt]
    flu: [kshf-2023-treatment/diu, kshf-2023-treatment/team]
    three: [kshf-2023-treatment/icd]
    up: [kshf-2023-treatment/keep]
    icd: [kshf-2023-treatment/icd, kshf-2023-treatment/mi]
    more: [kshf-2023-treatment/iva, kshf-2023-treatment/veri]
columns:
  - kind: text
    id: tx
    title: Diagram
    items:
      - { id: body, body: true, title: 'Heart failure with reduced ejection fraction' }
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
  start["Heart failure with<br/>reduced ejection fraction"] --> four["ARNI (or ACE inhibitor, or ARB)<br/>+ beta-blocker + MRA<br/>+ SGLT2 inhibitor"]
  four --> flu["Diuretic for fluid;<br/>self-care and team follow-up"]
  flu --> three{"Ejection fraction after<br/>3 months or more?"}
  three -->|above 40%| up["Keep all<br/>the medicines"]
  three -->|35% or less, symptoms| icd["Consider a<br/>defibrillator (ICD)"]
  three -->|still symptoms| more["Ivabradine or vericiguat<br/>in selected people"]
```

Point at a box to see the recommendation behind it.

No defibrillator is placed within 40 days of a myocardial infarction. The guideline also covers resynchronisation therapy, which is not drawn here. See [preserved ejection fraction](../heart-failure-preserved/).
