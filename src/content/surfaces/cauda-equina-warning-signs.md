---
title: 'Back pain with numbness or bladder trouble'
license: cc-by-4.0
diagram:
  summary: 'Cauda equina syndrome: ask directly, people do not tell by themselves.'
  topic: "Bones, joints and pain"
  anamnesis: Warning signs
  status: draft
  drafted: 2026-12-28
  conditions: [{ name: 'Cauda equina syndrome' }]
  specialties: [Emergency medicine, Neurosurgery, Orthopaedics]
  systems: [Nervous system, Musculoskeletal system]
  stages: [Diagnosis]
  patients: [Adults]
  boxes:
    start: [ces-review-2024/signs]
    q1: [ces-review-2024/signs]
    q2: [ces-review-2024/signs]
    q3: [ces-review-2024/signs]
    q4: [ces-review-2024/signs]
    any: [ces-review-2024/early]
    mri: [ces-review-2024/mri]
    site: [ces-review-2024/trans]
    tr: [ces-review-2024/trans]
    safe: [ces-review-2024/early]
columns:
  - kind: text
    id: tx
    title: Diagram
    items:
      - { id: body, body: true, title: 'Back pain with numbness or bladder trouble' }
  - { kind: evidence, id: ev, title: Recommendations }
  - kind: anatomy
    id: an
    title: Anatomy
    items:
      - { id: sacrum, label: Sacrum, latin: 'os sacrum', select: ['ZA:Sacrum'], view: back }
links:
  - { from: 'box:mri', to: sacrum, type: shown-on-body }
---

```mermaid
flowchart TD
  start["Back pain, often into<br/>one or both legs"] --> q1["Is it numb between the legs, or does<br/>wiping feel different?"]
  q1 --> q2["Trouble starting to pass urine, no urge,<br/>or leaking? Bowel?"]
  q2 --> q3["Weak legs, both<br/>legs hurting?"]
  q3 --> q4["Has feeling during<br/>sex changed?"]
  q4 --> any{"Any of these,<br/>new?"}
  any -->|yes| site{"MRI here,<br/>now?"}
  site -->|yes| mri["Emergency MRI, then<br/>spinal surgeon"]
  site -->|no| tr["Send at once to a hospital<br/>that has it, also at night"]
  any -->|no| safe["Explain these signs: come<br/>back at once if they begin"]
```

Point at a box to see the recommendation behind it.

The wording of the questions is general knowledge.
