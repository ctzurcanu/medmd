---
title: 'Atypical haemolytic uraemic syndrome'
license: cc-by-4.0
diagram:
  summary: 'Broken red cells, few platelets, failing kidneys.'
  topic: Kidneys and urinary tract
  status: draft
  drafted: 2026-12-27
  conditions: [{ name: 'Atypical hemolytic uremic syndrome' }]
  specialties: [Nephrology, Haematology]
  systems: [Urinary system, Blood]
  stages: [Diagnosis, Treatment]
  patients: [Adults, Children]
  boxes:
    start: none
    ad: [br-ahus-2025/ttp]
    ttp: [br-ahus-2025/ttp]
    stec: [br-ahus-2025/stec]
    sup: [br-ahus-2025/stec]
    oth: none
    cau: none
    dx: [br-ahus-2025/ecu]
    vac: [br-ahus-2025/vac]
    gen: [br-ahus-2025/gen]
columns:
  - kind: text
    id: tx
    title: Diagram
    items:
      - { id: body, body: true, title: 'Atypical haemolytic uraemic syndrome' }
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
  start["Low platelets, anaemia with broken<br/>red cells, creatinine rising"] --> ad{"ADAMTS13<br/>under 10%?"}
  ad -->|yes| ttp["TTP: plasma<br/>exchange now"]
  ad -->|no| stec{"Shiga toxin<br/>in the stool?"}
  stec -->|yes| sup["Fluids, dialysis<br/>if needed"]
  stec -->|no| oth{"Medicine, very high pressure,<br/>pregnancy, lupus, cancer?"}
  oth -->|yes| cau["Treat the cause; if kidneys do not<br/>recover, think of atypical HUS"]
  oth -->|no| dx["Atypical HUS: complement<br/>blocker at once"]
  cau --> dx
  dx --> vac["Meningococcal vaccines; antibiotic<br/>until they protect"]
  vac --> gen["Genetic test, to decide together<br/>whether it can be stopped"]
```

Point at a box to see the recommendation behind it.

The limit of 10%, fluids and other causes are general knowledge. See also [TTP](../thrombotic-thrombocytopenic-purpura/).
