---
title: 'Serious MRSA infection'
license: cc-by-4.0
diagram:
  summary: 'Blood, bone and lung: which antibiotic and how long.'
  topic: Infections
  status: draft
  drafted: 2026-12-27
  conditions: [{ name: 'MRSA' }, { name: 'Bacteraemia' }]
  specialties: [Infectious diseases]
  systems: [Immune system]
  stages: [Treatment]
  patients: [Adults]
  boxes:
    start: none
    blood: [bsac-mrsa-2021/bact]
    comp: [bsac-mrsa-2021/dur]
    d14: [bsac-mrsa-2021/dur]
    d28: [bsac-mrsa-2021/dur]
    bone: [bsac-mrsa-2021/bone]
    bt: [bsac-mrsa-2021/bone]
    lung: [bsac-mrsa-2021/pneu]
columns:
  - kind: text
    id: tx
    title: Diagram
    items:
      - { id: body, body: true, title: 'Serious MRSA infection' }
  - { kind: evidence, id: ev, title: Recommendations }
  - kind: anatomy
    id: an
    title: Anatomy
    items:
      - { id: lungs, label: Lungs, latin: 'pulmones', select: ['TA98PULMONARY:male:whole'], view: front }
      - { id: femur, label: Thigh bone, latin: 'femur', select: ['TA98BODY:A02.5.04.001'], view: front }
links:
  - { from: 'box:lung', to: lungs, type: shown-on-body }
  - { from: 'box:bone', to: femur, type: shown-on-body }
---

```mermaid
flowchart TD
  start{"Where?"} -->|blood| blood["Vancomycin by vein; if not<br/>possible, linezolid"]
  start -->|bone or joint| bone["Surgery or drainage where needed;<br/>glycopeptide by vein<br/>for 2 weeks"]
  start -->|necrotising pneumonia| lung["Vancomycin or linezolid;<br/>not daptomycin"]
  blood --> comp{"Complicated?"}
  comp -->|no| d14["At least 14 days"]
  comp -->|yes| d28["At least 28 days"]
  bone --> bt["In all: at least 4 weeks for joints,<br/>6 weeks for bone"]
```

Point at a box to see the recommendation behind it.

Endocarditis has its own guideline.
