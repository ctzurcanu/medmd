---
title: 'Type 2 diabetes with kidney disease'
license: cc-by-4.0
diagram:
  summary: 'Which medicines protect, and how to dose metformin.'
  topic: Hormones
  status: draft
  drafted: 2026-12-27
  conditions: [{ name: 'Type 2 diabetes' }, { name: 'Chronic kidney disease' }]
  specialties: [Endocrinology, Nephrology, General practice]
  systems: [Endocrine system, Urinary system]
  stages: [Treatment]
  patients: [Adults]
  boxes:
    start: [ukka-t2d-ckd-2025/hba]
    sg: [ukka-t2d-ckd-2025/sg, ukka-t2d-ckd-2025/sick]
    met: [ukka-t2d-ckd-2025/m45]
    full: [ukka-t2d-ckd-2025/m45]
    half: [ukka-t2d-ckd-2025/m45]
    none: [ukka-t2d-ckd-2025/m30]
    alb: [ukka-t2d-ckd-2025/glp]
    glp: [ukka-t2d-ckd-2025/glp]
    dpp: [ukka-t2d-ckd-2025/dpp]
columns:
  - kind: text
    id: tx
    title: Diagram
    items:
      - { id: body, body: true, title: 'Type 2 diabetes with kidney disease' }
  - { kind: evidence, id: ev, title: Recommendations }
  - kind: anatomy
    id: an
    title: Anatomy
    items:
      - { id: kidneys, label: Kidneys, latin: 'renes', select: ['ZA:Kidney.l', 'ZA:Kidney.r'], view: back }
links:
  - { from: 'box:sg', to: kidneys, type: shown-on-body }
---

```mermaid
flowchart TD
  start["Agree a personal<br/>HbA1c target"] --> sg["SGLT2 inhibitor if eGFR<br/>is above 20"]
  sg --> met{"Metformin:<br/>eGFR?"}
  met -->|above 45| full["Continue; review the<br/>dose below 60"]
  met -->|30 to 45| half["At most 1000 mg a day,<br/>check every 3 months"]
  met -->|below 30| none["Usually left out"]
  full --> alb{"Protein in<br/>the urine?"}
  half --> alb
  none --> alb
  alb -->|yes, eGFR above 25| glp["Consider weekly<br/>semaglutide"]
  alb -->|no, more needed| dpp["GLP-1 medicine or<br/>DPP-4 inhibitor"]
```

Point at a box to see the recommendation behind it.

SGLT2 inhibitors are paused when a person cannot eat or drink, and avoided with an active foot ulcer. Metformin is paused in acute kidney injury. See also [SGLT2 inhibitors in kidney disease](../sglt2-kidney-disease/).
