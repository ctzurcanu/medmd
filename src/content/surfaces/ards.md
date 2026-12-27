---
title: 'Acute respiratory distress syndrome (ARDS)'
license: cc-by-nc-4.0
diagram:
  summary: 'Oxygen, protective ventilation, prone position and ECMO.'
  topic: Lungs and breathing
  status: draft
  drafted: 2026-12-27
  conditions: [{ name: 'Acute respiratory distress syndrome' }]
  specialties: [Intensive care]
  systems: [Respiratory system]
  stages: [Treatment]
  patients: [Adults]
  boxes:
    start: none
    hf: [esicm-ards-2023/hf]
    cov: [esicm-ards-2023/cpap, esicm-ards-2023/awake]
    tube: none
    low: [esicm-ards-2023/low]
    avoid: [esicm-ards-2023/rec, esicm-ards-2023/nmba, esicm-ards-2023/co2]
    p: [esicm-ards-2023/prone]
    prone: [esicm-ards-2023/prone]
    goon: [esicm-ards-2023/low, esicm-ards-2023/peep]
    sev: [esicm-ards-2023/ecmo]
    ecmo: [esicm-ards-2023/ecmo]
columns:
  - kind: text
    id: tx
    title: Diagram
    items:
      - { id: body, body: true, title: 'Acute respiratory distress syndrome (ARDS)' }
  - { kind: evidence, id: ev, title: Recommendations }
  - kind: anatomy
    id: an
    title: Anatomy
    items:
      - { id: lungs, label: Lungs, latin: 'pulmones', select: ['TA98PULMONARY:male:whole'], view: front }
links:
  - { from: 'box:low', to: lungs, type: shown-on-body }
  - { from: 'box:prone', to: lungs, type: shown-on-body }
---

```mermaid
flowchart TD
  start["Acute hypoxaemic<br/>respiratory failure"] --> hf["High-flow nasal oxygen"]
  hf --> cov["COVID-19: CPAP and awake<br/>prone position can be<br/>considered"]
  hf --> tube{"Needs intubation?"}
  tube -->|yes| low["Tidal volume 4 to 8 ml/kg of<br/>predicted body weight"]
  low --> avoid["No recruitment manoeuvres or<br/>muscle relaxants as routine"]
  low --> p{"PaO2/FiO2<br/>below 150?"}
  p -->|no| goon["Continue"]
  p -->|yes| prone["Prone position,<br/>early"]
  prone --> sev{"Still severe, by the<br/>EOLIA criteria?"}
  sev -->|yes| ecmo["ECMO in an<br/>expert centre"]
  sev -->|no| goon
```

Point at a box to see the recommendation behind it.

The guideline could not recommend for or against a higher PEEP strategy.
