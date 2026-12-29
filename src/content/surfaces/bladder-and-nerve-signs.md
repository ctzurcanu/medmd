---
title: 'Bladder trouble: is it the nerves?'
license: cc-by-4.0
diagram:
  summary: 'Questions the bladder clinic should not forget.'
  topic: Brain and nerves
  anamnesis: Warning signs
  status: draft
  drafted: 2026-12-29
  conditions: [{ name: 'Urinary bladder, neurogenic' }, { name: 'Lower urinary tract symptoms' }]
  specialties: [Urology, Neurology, General practice]
  systems: [Nervous system, Urinary system]
  stages: [Diagnosis]
  patients: [Adults]
  boxes:
    sud: [ici-rs-neuro-2025/back]
    three: [ici-rs-neuro-2025/full]
    walk: [ici-rs-neuro-2025/neuro]
    dry: [ici-rs-neuro-2025/auto]
    stand_: [ici-rs-neuro-2025/auto]
    old_: [ici-rs-neuro-2025/known]
    bowel: [ici-rs-neuro-2025/con]
    ref: [ici-rs-neuro-2025/ms]
    start: none
    em: none
    any: none
columns:
  - kind: text
    id: tx
    title: Diagram
    items:
      - { id: body, body: true, title: 'Bladder trouble: is it the nerves?' }
  - { kind: evidence, id: ev, title: Recommendations }
  - kind: anatomy
    id: an
    title: Anatomy
    items:
      - { id: bladder, label: Bladder, latin: 'vesica urinaria', select: ['ZA:Urinary bladder'], view: front, around: [skeletal, urinary] }
      - { id: spine, label: Spine, latin: 'columna vertebralis', select: ['TA98BODY:A02.2.00.001'], view: back }
links:
  - { from: 'box:start', to: bladder, type: shown-on-body }
  - { from: 'box:walk', to: spine, type: shown-on-body }
---

```mermaid
flowchart TD
  start["Leaking, urgency, or<br/>cannot empty"] --> sud{"Sudden, with numb saddle<br/>or weak legs?"}
  sud -->|yes| em["Emergency<br/>now"]
  sud -->|no| three["Bowel trouble too?<br/>Sexual trouble too?"]
  three --> walk["Numb, weak, unsteady? Speech, sight,<br/>memory changed?"]
  walk --> dry["Dry mouth and eyes, constipation,<br/>cold blue hands?"]
  dry --> stand_["Dizzy on standing? Measure pressure<br/>lying, then after 3 minutes standing"]
  stand_ --> old_["Pelvic or back operation, birth<br/>problem, past nerve illness?"]
  old_ --> any{"Any<br/>yes?"}
  any -->|yes| ref["Neurology: may be<br/>the first sign"]
  any -->|no| bowel["Treat constipation,<br/>usual care"]
  click em "/diagrams/cauda-equina-warning-signs"
  click bowel "/diagrams/urine-leakage-history"
```

Point at a box to see the recommendation behind it.

The emergency step is general knowledge.
