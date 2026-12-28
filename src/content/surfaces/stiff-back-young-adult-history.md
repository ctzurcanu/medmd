---
title: 'Young, and the back is stiff in the morning'
license: cc-by-nc-4.0
diagram:
  summary: 'Three questions, then eight.'
  topic: "Bones, joints and pain"
  anamnesis: Asking about a symptom
  status: draft
  drafted: 2026-12-28
  conditions: [{ name: 'Spondylarthropathies' }, { name: 'Back pain' }]
  specialties: [Rheumatology, General practice, Orthopaedics]
  systems: [Musculoskeletal system]
  stages: [Diagnosis]
  patients: [Adults]
  boxes:
    pre: [utah-axspa-2025/pre]
    mov: [utah-axspa-2025/q]
    heel: [utah-axspa-2025/q]
    gut: [utah-axspa-2025/q]
    fam: [utah-axspa-2025/q]
    cnt: [utah-axspa-2025/cut, utah-axspa-2025/lim]
    ref: [utah-axspa-2025/cut]
    start: none
    oth: none
    ex: none
columns:
  - kind: text
    id: tx
    title: Diagram
    items:
      - { id: body, body: true, title: 'Young, and the back is stiff in the morning' }
  - { kind: evidence, id: ev, title: Recommendations }
  - kind: anatomy
    id: an
    title: Anatomy
    items:
      - { id: spine, label: Spine, latin: 'columna vertebralis', select: ['TA98BODY:A02.2.00.001'], view: back }
links:
  - { from: 'box:start', to: spine, type: shown-on-body }
---

```mermaid
flowchart TD
  start["Back pain"] --> pre{"Began before 45, slowly,<br/>for over 3 months?"}
  pre -->|no| oth["Ask about the usual<br/>back warning signs"]
  pre -->|yes| mov["Better with movement? Wakes you at night?<br/>Ibuprofen helps within 2 days?"]
  mov --> heel["Heel pain? Swollen<br/>joints or fingers?"]
  heel --> gut["Psoriasis, bowel inflammation,<br/>a painful red eye?"]
  gut --> fam["The same in<br/>the family?"]
  fam --> cnt{"Three or<br/>more yes?"}
  cnt -->|yes| ref["Rheumatologist: blood test,<br/>MRI"]
  cnt -->|no| ex["Movement; ask again<br/>if it stays"]
  click oth "/diagrams/back-pain-warning-signs"
  click ref "/diagrams/axial-spondyloarthritis"
```

Point at a box to see the recommendation behind it.

The last box on the right is general knowledge.
