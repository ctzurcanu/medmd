---
title: "Initial molecular testing for pulmonary TB"
license: cc-by-nc-sa-3.0-igo
diagram:
  summary: "How access to respiratory samples affects the choice of initial test in adults and adolescents."
  topic: Infections
  status: draft
  drafted: 2026-12-30
  conditions: [{ name: "Tuberculosis" }]
  specialties: ["Infectious diseases", "Respiratory medicine"]
  systems: ["Respiratory system"]
  stages: ["Diagnosis"]
  patients: ["Adults", "Adolescents"]
  boxes:
    start: [who-tb-diagnosis-2026/near, who-tb-diagnosis-2026/automated]
    kind: [who-tb-diagnosis-2026/near, who-tb-diagnosis-2026/automated]
    nearby: [who-tb-diagnosis-2026/near]
    sputum: [who-tb-diagnosis-2026/near]
    tongue: [who-tb-diagnosis-2026/near]
    resp: [who-tb-diagnosis-2026/automated]
    auto: [who-tb-diagnosis-2026/automated]
    swab: [who-tb-diagnosis-2026/automated]
    refer: [who-tb-diagnosis-2026/rifampicin]
columns:
  - kind: text
    id: tx
    title: Diagram
    items:
      - { id: body, body: true, title: "Initial molecular testing for pulmonary TB" }
  - { kind: evidence, id: ev, title: Recommendations }
  - kind: anatomy
    id: an
    title: Anatomy
    items:
      - { id: lungs, label: "Lungs", select: ["TA98PULMONARY:male:whole"], view: front }
      - { id: tongue, label: "Tongue", select: ["TA98TONGUE:male:whole"], view: front }
links:
  - { from: 'box:start', to: lungs, type: shown-on-body }
  - { from: 'box:tongue', to: tongue, type: shown-on-body }
  - { from: 'box:swab', to: tongue, type: shown-on-body }
---

```mermaid
flowchart TD
  start["Possible pulmonary TB or positive screen"]
  kind{"Which molecular test is available?"}
  nearby{"Sputum available?"}
  sputum["Near-patient NAAT on sputum"]
  tongue["Near-patient NAAT on a tongue swab"]
  resp{"Respiratory sample available?"}
  auto["Test the respiratory sample"]
  swab["Consider a tongue swab"]
  refer["If positive, refer for drug susceptibility testing"]
  start --> kind
  kind -->|Near-patient| nearby
  kind -->|Low-complexity automated| resp
  nearby -->|Yes| sputum
  nearby -->|No| tongue
  resp -->|Yes| auto
  resp -->|No| swab
  sputum --> refer
  tongue --> refer
```

For adults and adolescents without HIV who have symptoms or a positive pulmonary TB screen. NAAT means nucleic acid amplification test. A tongue swab is less sensitive than sputum. A negative test can miss disease. The chart compares two WHO test classes.
