---
title: 'Polycystic kidney disease'
license: cc-by-nc-4.0
diagram:
  summary: 'Who benefits from tolvaptan.'
  topic: Kidneys and urinary tract
  status: draft
  drafted: 2026-12-27
  conditions: [{ name: 'Polycystic kidney disease' }]
  specialties: [Nephrology]
  systems: [Urinary system]
  stages: [Treatment]
  patients: [Adults]
  boxes:
    start: none
    all: none
    age: [era-adpkd-2022/who]
    oth: [era-adpkd-2022/old]
    fast: [era-adpkd-2022/who, era-adpkd-2022/young]
    slow: none
    talk: [era-adpkd-2022/eff]
    tol: none
    liv: none
columns:
  - kind: text
    id: tx
    title: Diagram
    items:
      - { id: body, body: true, title: 'Polycystic kidney disease' }
  - { kind: evidence, id: ev, title: Recommendations }
  - kind: anatomy
    id: an
    title: Anatomy
    items:
      - { id: kidneys, label: Kidneys, latin: 'renes', select: ['ZA:Kidney.l', 'ZA:Kidney.r'], view: back }
links:
  - { from: 'box:start', to: kidneys, type: shown-on-body }
---

```mermaid
flowchart TD
  start["Many cysts in both kidneys,<br/>often in the family"] --> all["Everyone: blood pressure,<br/>little salt, plenty of water"]
  all --> age{"55 or younger,<br/>eGFR 25 or more?"}
  age -->|no| oth["Fast loss over 55: look<br/>for another cause"]
  age -->|yes| fast{"Fast loss of function,<br/>or very large kidneys?"}
  fast -->|no| slow["Check every<br/>1–3 years"]
  fast -->|yes| talk["Talk about tolvaptan: slows the loss,<br/>but much thirst and urine"]
  talk --> tol["Tolvaptan"]
  tol --> liv["Liver test every month<br/>for 18 months"]
```

Point at a box to see the recommendation behind it.

Care for everyone, the size of the kidneys, thirst and liver tests are general knowledge.
