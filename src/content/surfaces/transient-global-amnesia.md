---
title: 'Transient global amnesia'
license: cc-by-4.0
diagram:
  summary: 'Hours without new memories.'
  topic: Brain and nerves
  status: draft
  drafted: 2026-12-27
  conditions: [{ name: 'Transient global amnesia' }]
  specialties: [Neurology, Emergency medicine]
  systems: [Nervous system]
  stages: [Diagnosis]
  patients: [Adults, Older people]
  boxes:
    start: [dgn-tga-2023/dx]
    typ: [dgn-tga-2023/age]
    urg: [dgn-tga-2023/aty]
    mri: [dgn-tga-2023/dwi]
    out: [dgn-tga-2023/dwi]
    ves: [dgn-tga-2023/dwi]
    watch: [dgn-tga-2023/tr]
    again: [dgn-tga-2023/eeg]
    eeg: [dgn-tga-2023/eeg]
    fine: [dgn-tga-2023/tr]
columns:
  - kind: text
    id: tx
    title: Diagram
    items:
      - { id: body, body: true, title: 'Transient global amnesia' }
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
  start["Suddenly asks the same questions<br/>again and again, else well"] --> typ{"Seen by others, no weakness, no<br/>injury, no seizure, over 30?"}
  typ -->|no| urg["Urgent: stroke, seizure,<br/>low glucose, poisoning"]
  typ -->|yes| watch["Watch until memory returns,<br/>within 24 hours"]
  urg --> mri["MRI"]
  mri --> out{"Spots outside the<br/>hippocampus?"}
  out -->|yes| ves["Look for a cause<br/>in vessels and heart"]
  watch --> again{"Has it happened<br/>before?"}
  again -->|yes| eeg["EEG for<br/>epilepsy"]
  again -->|no| fine["No treatment; the gap of<br/>some hours stays"]
  out -->|no| watch
```

Point at a box to see the recommendation behind it.

What to look for in the urgent case is partly general knowledge.
