---
title: 'SGLT2 inhibitors in kidney disease'
license: cc-by-4.0
diagram:
  summary: 'Checks before starting, doses of other medicines and sick days.'
  topic: Kidneys and urinary tract
  status: draft
  drafted: 2026-12-27
  conditions: [{ name: 'Chronic kidney disease' }]
  specialties: [Nephrology, General practice, Endocrinology]
  systems: [Urinary system]
  stages: [Treatment, Follow-up]
  patients: [Adults]
  boxes:
    start: [ukka-sglt2-2023/dm, ukka-sglt2-2023/mid, ukka-sglt2-2023/hi, ukka-sglt2-2023/low]
    safe: [ukka-sglt2-2023/t1, ukka-sglt2-2023/dka, ukka-sglt2-2023/foot]
    no: [ukka-sglt2-2023/t1, ukka-sglt2-2023/foot]
    ins: [ukka-sglt2-2023/hypo]
    red: [ukka-sglt2-2023/hypo]
    go: [ukka-sglt2-2023/ras]
    adv: [ukka-sglt2-2023/sick, ukka-sglt2-2023/dka, ukka-sglt2-2023/diu]
    cont: [ukka-sglt2-2023/cont, ukka-sglt2-2023/nocheck]
columns:
  - kind: text
    id: tx
    title: Diagram
    items:
      - { id: body, body: true, title: 'SGLT2 inhibitors in kidney disease' }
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
  start["Chronic kidney disease,<br/>with or without type 2 diabetes"] --> safe{"Type 1 diabetes, ketoacidosis<br/>or active foot disease?"}
  safe -->|yes| no["Do not start without<br/>the specialist team"]
  safe -->|no| ins{"Insulin or<br/>sulfonylurea?"}
  ins -->|yes| red["Consider lowering<br/>that dose"]
  ins -->|no| go["Start, together with<br/>a RAS blocker"]
  red --> go
  go --> adv["Sick-day advice: pause when ill;<br/>signs of ketoacidosis"]
  adv --> cont["Continue until dialysis<br/>or transplantation"]
```

Point at a box to see the recommendation behind it.

The strength of the recommendation depends on eGFR and protein in the urine. A small early fall in eGFR is expected and is not a reason to stop.
