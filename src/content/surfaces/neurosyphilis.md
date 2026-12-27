---
title: 'Neurosyphilis'
license: cc-by-4.0
diagram:
  summary: 'Blood test, spinal fluid, and 14 days of treatment.'
  topic: Brain and nerves
  status: draft
  drafted: 2026-12-27
  conditions: [{ name: 'Neurosyphilis' }]
  specialties: [Neurology, Infectious diseases]
  systems: [Nervous system]
  stages: [Diagnosis, Treatment]
  patients: [Adults]
  boxes:
    start: [dgn-neurosyphilis-2026/ser]
    pos: [dgn-neurosyphilis-2026/ser]
    no: none
    only: [dgn-neurosyphilis-2026/eye]
    csf: [dgn-neurosyphilis-2026/csf, dgn-neurosyphilis-2026/ab]
    abn: [dgn-neurosyphilis-2026/ab, dgn-neurosyphilis-2026/scar]
    other: [dgn-neurosyphilis-2026/scar]
    tx: [dgn-neurosyphilis-2026/tx, dgn-neurosyphilis-2026/dox, dgn-neurosyphilis-2026/treat]
    more: [dgn-neurosyphilis-2026/mri, dgn-neurosyphilis-2026/sti]
columns:
  - kind: text
    id: tx
    title: Diagram
    items:
      - { id: body, body: true, title: 'Neurosyphilis' }
  - { kind: evidence, id: ev, title: Recommendations }
  - kind: anatomy
    id: an
    title: Anatomy
    items:
      - { id: brain, label: Brain, latin: 'encephalon', select: ['ZA:collection:Brain'], view: side }
links:
  - { from: 'box:csf', to: brain, type: shown-on-body }
---

```mermaid
flowchart TD
  start["Neurological or psychiatric<br/>signs that fit"] --> pos{"Syphilis blood<br/>test positive?"}
  pos -->|no| no["Look for other causes"]
  pos -->|yes| only{"Only eye or<br/>ear signs?"}
  only -->|no| csf["Spinal fluid: cells, protein,<br/>antibody production"]
  only -->|yes| tx["Penicillin G by vein or ceftriaxone<br/>2 g a day, 14 days"]
  csf --> abn{"Findings fit<br/>neurosyphilis?"}
  abn -->|yes| tx
  abn -->|no| other["Other causes; antibodies alone<br/>may be an old scar"]
  tx --> more["Brain MRI; test for HIV,<br/>hepatitis B and C"]
```

Point at a box to see the recommendation behind it.

Doxycycline for 28 days is considered only if both medicines are impossible and pregnancy is excluded. See also [treating syphilis](../syphilis-treatment/).
