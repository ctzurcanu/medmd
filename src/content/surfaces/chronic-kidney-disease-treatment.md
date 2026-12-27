---
title: 'Slowing chronic kidney disease'
license: us-public-domain
diagram:
  summary: 'Medicines that protect the kidneys and the heart.'
  topic: Kidneys and urinary tract
  status: draft
  drafted: 2026-12-27
  conditions: [{ name: 'Chronic kidney disease' }]
  specialties: [Nephrology, General practice]
  systems: [Urinary system, Cardiovascular system]
  stages: [Treatment]
  patients: [Adults]
  boxes:
    start: [va-ckd-2025/st]
    bp: [va-ckd-2025/ace, va-ckd-2025/bp]
    ace: [va-ckd-2025/ace, va-ckd-2025/add]
    sg: [va-ckd-2025/sgl]
    sgl: [va-ckd-2025/sgl]
    dm: [va-ckd-2025/glp]
    glp: [va-ckd-2025/glp, va-ckd-2025/fin]
    mon: [va-ckd-2025/mon]
columns:
  - kind: text
    id: tx
    title: Diagram
    items:
      - { id: body, body: true, title: 'Slowing chronic kidney disease' }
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
  start["Chronic kidney disease,<br/>not on dialysis:<br/>statin"] --> bp{"High blood pressure<br/>with albumin in urine?"}
  bp -->|yes| ace["ACE inhibitor or ARB; then thiazide<br/>or calcium channel blocker"]
  bp -->|no| sg{"Diabetes, heart failure or<br/>albumin over 200 mg/g?"}
  ace --> sg
  sg -->|yes| sgl["Add an SGLT2<br/>inhibitor"]
  sg -->|no| mon["Test at least<br/>yearly"]
  sgl --> dm{"Type 2 diabetes<br/>with albuminuria?"}
  dm -->|yes| glp["Add a GLP-1 agonist;<br/>consider finerenone"]
  dm -->|no| mon
  glp --> mon
```

Point at a box to see the recommendation behind it.

An ACE inhibitor or ARB that is well tolerated continues when eGFR falls under 30.
