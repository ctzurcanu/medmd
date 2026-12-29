---
title: 'Pneumonia: think of water and travel'
license: cdc-public-domain
diagram:
  summary: 'Fourteen days back: hotel, hospital, spray.'
  topic: Infections
  anamnesis: "Habits, home, work and travel"
  status: draft
  drafted: 2026-12-29
  conditions: [{ name: 'Legionnaires'' disease' }, { name: 'Pneumonia' }]
  specialties: [Emergency medicine, Pulmonology, Infectious diseases]
  systems: [Respiratory system]
  stages: [Diagnosis]
  patients: [Adults]
  boxes:
    start: [cdc-legionella-2025/days]
    trip_: [cdc-legionella-2025/trip]
    care_: [cdc-legionella-2025/care]
    spray: [cdc-legionella-2025/link]
    weak: [cdc-legionella-2025/who]
    fail: [cdc-legionella-2025/who]
    test_: [cdc-legionella-2025/who]
    usual: none
    rep: none
columns:
  - kind: text
    id: tx
    title: Diagram
    items:
      - { id: body, body: true, title: 'Pneumonia: think of water and travel' }
  - { kind: evidence, id: ev, title: Recommendations }
  - kind: anatomy
    id: an
    title: Anatomy
    items:
      - { id: lungs, label: Lungs, latin: 'pulmones', select: ['TA98PULMONARY:male:whole'], view: front }
links:
  - { from: 'box:start', to: lungs, type: shown-on-body }
---

```mermaid
flowchart TD
  start["Pneumonia: think back<br/>14 days before it began"] --> trip_["Nights in a hotel,<br/>ship, holiday flat?"]
  trip_ --> care_["In hospital or a<br/>care home?"]
  care_ --> spray["Hot tub, fountain, showers, cooling<br/>tower? Others ill there?"]
  spray --> weak["Weak immunity, smoking,<br/>lung disease, over 50?"]
  weak --> fail{"Any yes, severe, or no better<br/>with antibiotics?"}
  fail -->|yes| test_["Test for Legionella:<br/>urine and sputum"]
  fail -->|no| usual["Usual care"]
  test_ --> rep["If positive: tell the health<br/>office, it finds the source"]
  click trip_ "/diagrams/travel-fever-history"
```

Point at a box to see the recommendation behind it.

The examples of water sources, smoking and age, the kinds of test and reporting are general knowledge.
