---
title: 'Fainting in adults: what to ask'
license: cc-by-4.0
diagram:
  summary: 'Before, during and after, also from a witness.'
  topic: Heart and circulation
  anamnesis: Asking about a symptom
  status: draft
  drafted: 2026-12-28
  conditions: [{ name: 'Syncope' }]
  specialties: [Emergency medicine, Cardiology]
  systems: [Cardiovascular system, Nervous system]
  stages: [Diagnosis]
  patients: [Adults]
  boxes:
    start: none
    was: none
    seiz: none
    hi: [it-syncope-2024/high, it-syncope-2024/fam]
    heart: [it-syncope-2024/high, it-syncope-2024/fam]
    lo: [it-syncope-2024/low, it-syncope-2024/young]
    ref: [it-syncope-2024/low]
    mid: [it-syncope-2024/mid]
    exam: [it-syncope-2024/bp, it-syncope-2024/ecg]
columns:
  - kind: text
    id: tx
    title: Diagram
    items:
      - { id: body, body: true, title: 'Fainting in adults: what to ask' }
  - { kind: evidence, id: ev, title: Recommendations }
  - kind: anatomy
    id: an
    title: Anatomy
    items:
      - { id: heart, label: Heart, latin: 'cor', select: ['TA98HEART:male:whole'] }
links:
  - { from: 'box:heart', to: heart, type: shown-on-body }
---

```mermaid
flowchart TD
  start["Sudden loss of consciousness:<br/>before, during, after, witness?"] --> was{"Short, limp, and quickly<br/>well again?"}
  was -->|"no, long shaking, confused after"| seiz["Think of<br/>a seizure"]
  was -->|yes| exam["Always: blood pressure lying<br/>and standing, and an ECG"]
  exam --> hi{"During effort, lying down, only palpitations before,<br/>chest pain, heart disease, sudden<br/>death in the family?"}
  hi -->|yes| heart["Suspect the heart:<br/>stay in hospital"]
  hi -->|no| lo{"Long standing, heat, pain, toilet, standing up,<br/>felt sick and warm before?"}
  lo -->|yes| ref["Common faint or low pressure on<br/>standing: explain, go home"]
  lo -->|no| mid["Unclear: observe<br/>for some hours"]
```

Point at a box to see the recommendation behind it.

Telling a faint from a seizure is general knowledge; see also [first seizure](../first-seizure-history/). Ask about new medicines and black stools.
