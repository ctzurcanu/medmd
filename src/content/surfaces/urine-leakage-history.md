---
title: 'Leaking urine: what to ask'
license: us-government-work
diagram:
  summary: 'A diary for 2–3 days tells most of it.'
  topic: Kidneys and urinary tract
  anamnesis: Asking about a symptom
  status: draft
  drafted: 2026-12-28
  conditions: [{ name: 'Urinary incontinence' }]
  specialties: [Urology, Gynaecology, General practice]
  systems: [Urinary system]
  stages: [Diagnosis]
  patients: [Adults, Older people]
  boxes:
    start: [niddk-bladder-2021/hist]
    al: none
    ref: none
    dia: [niddk-bladder-2021/dia]
    when: [niddk-bladder-2021/dia]
    st: [niddk-bladder-2021/test]
    ur: [niddk-bladder-2021/dia]
    ov: [niddk-bladder-2021/test]
    mix: none
columns:
  - kind: text
    id: tx
    title: Diagram
    items:
      - { id: body, body: true, title: 'Leaking urine: what to ask' }
  - { kind: evidence, id: ev, title: Recommendations }
  - kind: anatomy
    id: an
    title: Anatomy
    items:
      - { id: bladder, label: Bladder, latin: 'vesica urinaria', select: ['ZA:Urinary bladder'], view: front, around: [skeletal, urinary] }
links:
  - { from: 'box:st', to: bladder, type: shown-on-body }
  - { from: 'box:ur', to: bladder, type: shown-on-body }
  - { from: 'box:ov', to: bladder, type: shown-on-body }
---

```mermaid
flowchart TD
  start["Leaks urine: since when, how much,<br/>pads, births, operations, medicines?"] --> al{"Blood, pain, new leg weakness<br/>or numb saddle?"}
  al -->|yes| ref["Doctor soon; weakness<br/>or numbness today"]
  al -->|no| dia["Diary 2–3 days: drinks, toilet, leaks,<br/>urge, what you were doing"]
  dia --> when{"When does<br/>it leak?"}
  when -->|"cough, laugh, lift"| st["Stress leakage:<br/>cough test"]
  when -->|sudden strong urge| ur["Urge<br/>leakage"]
  when -->|"dribbles, never empty"| ov["Overflow: measure what<br/>stays in the bladder"]
  when -->|both| mix["Mixed: begin with<br/>the worse one"]
```

Point at a box to see the recommendation behind it.

The warning signs and the names of the types are general knowledge. A urine test belongs to every first visit.
