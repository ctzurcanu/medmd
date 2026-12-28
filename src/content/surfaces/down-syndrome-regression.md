---
title: 'Young person with Down syndrome loses skills'
license: cc-by-4.0
diagram:
  summary: 'Do not call it "just Down syndrome".'
  topic: Children and adolescents
  status: draft
  drafted: 2026-12-28
  conditions: [{ name: 'Down syndrome' }]
  specialties: [Neurology, Psychiatry, Paediatrics]
  systems: [Nervous system]
  stages: [Diagnosis]
  patients: [Adolescents, Adults]
  boxes:
    start: [dsrd-2022/name]
    fast: [dsrd-2022/name]
    slow: none
    com: [dsrd-2022/excl, dsrd-2022/work]
    found: [dsrd-2022/excl]
    tr: none
    deep: [dsrd-2022/mri, dsrd-2022/eeg]
    dsrd: [dsrd-2022/crit]
    cat: none
columns:
  - kind: text
    id: tx
    title: Diagram
    items:
      - { id: body, body: true, title: 'Young person with Down syndrome loses skills' }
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
  start["Speaks less, moves slowly, sleeps badly,<br/>no longer does daily tasks"] --> fast{"Within weeks<br/>to months?"}
  fast -->|"no, over years, older"| slow["Dementia<br/>assessment"]
  fast -->|yes| com["Thyroid, B12, coeliac, sleep apnoea,<br/>pain, hearing, abuse, loss, depression"]
  com --> found{"Cause<br/>found?"}
  found -->|yes| tr["Treat it and<br/>look again"]
  found -->|no| deep["MRI, EEG, lumbar<br/>puncture, antibodies"]
  deep --> dsrd["Regression disorder:<br/>possible or probable"]
  dsrd --> cat["Catatonia: try lorazepam; immune treatment<br/>in a special centre"]
```

Point at a box to see the recommendation behind it.

The list of causes and the last box are general knowledge; the source covers finding and naming the disorder, not treatment.
