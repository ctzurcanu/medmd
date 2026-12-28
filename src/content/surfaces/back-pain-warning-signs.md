---
title: 'Back pain: warning signs'
license: us-public-domain
diagram:
  summary: 'Four things not to miss.'
  topic: "Bones, joints and pain"
  anamnesis: Warning signs
  status: draft
  drafted: 2026-12-28
  conditions: [{ name: 'Low back pain' }]
  specialties: [General practice, Orthopaedics, Neurology]
  systems: [Musculoskeletal system, Nervous system]
  stages: [Diagnosis]
  patients: [Adults, Older people]
  boxes:
    start: none
    q1: [vadod-lbp-2022/cauda]
    a1: [vadod-lbp-2022/cauda]
    q2: [vadod-lbp-2022/inf]
    a2: [vadod-lbp-2022/inf]
    q3: [vadod-lbp-2022/fx]
    a3: [vadod-lbp-2022/fx]
    q4: [vadod-lbp-2022/ca]
    a4: [vadod-lbp-2022/ca]
    go: none
columns:
  - kind: text
    id: tx
    title: Diagram
    items:
      - { id: body, body: true, title: 'Back pain: warning signs' }
  - { kind: evidence, id: ev, title: Recommendations }
  - kind: anatomy
    id: an
    title: Anatomy
    items:
      - { id: spine, label: Spine, latin: 'columna vertebralis', select: ['TA98BODY:A02.2.00.001'], view: back }
      - { id: sacrum, label: Sacrum, latin: 'os sacrum', select: ['ZA:Sacrum'], view: back }
links:
  - { from: 'box:a2', to: spine, type: shown-on-body }
  - { from: 'box:a3', to: spine, type: shown-on-body }
  - { from: 'box:a4', to: spine, type: shown-on-body }
  - { from: 'box:a1', to: sacrum, type: shown-on-body }
---

```mermaid
flowchart TD
  start["Low back<br/>pain"] --> q1{"Cannot pass urine, leaks, numb saddle,<br/>legs getting weaker?"}
  q1 -->|yes| a1["Emergency MRI: nerves at the<br/>end of the spine pressed"]
  q1 -->|no| q2{"Fever, weak immunity, injected drugs,<br/>catheter, recent infection?"}
  q2 -->|yes| a2["Infection? MRI,<br/>ESR or CRP"]
  q2 -->|no| q3{"Fall, osteoporosis, long steroids,<br/>75 or older?"}
  q3 -->|yes| a3["Fracture?<br/>X-ray"]
  q3 -->|no| q4{"Had cancer, weight loss, no better after<br/>a month, over 50 with other signs?"}
  q4 -->|yes| a4["Cancer? MRI<br/>and X-ray"]
  q4 -->|no| go["No picture needed:<br/>keep moving"]
  click go "/diagrams/chronic-low-back-pain"
```

Point at a box to see the recommendation behind it.

The last step is general knowledge. One sign alone is often a false alarm; several together count.
