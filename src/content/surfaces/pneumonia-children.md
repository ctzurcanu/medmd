---
title: "Pneumonia in young children: outpatient treatment"
license: cc-by-nc-sa-3.0-igo
diagram:
  summary: "Danger signs, chest indrawing and fast breathing, and how long amoxicillin lasts."
  topic: Children and adolescents
  status: draft
  drafted: 2026-12-27
  conditions: [{ name: Pneumonia }]
  specialties: [Paediatrics, General practice, Emergency medicine]
  systems: [Respiratory system]
  stages: [Diagnosis, Treatment]
  patients: [Children]
  boxes:
    start: none
    ox: [who-children-2024/danger, who-children-2024/hypox]
    danger: [who-children-2024/danger]
    hosp: [who-children-2024/danger]
    indraw: [who-children-2024/indrawing]
    am5: [who-children-2024/indrawing]
    fast: [who-children-2024/fast]
    none: [who-children-2024/fast]
    hiv: [who-children-2024/fast]
    am3: [who-children-2024/fast]
    am5b: [who-children-2024/fast]
columns:
  - kind: text
    id: tx
    title: Diagram
    items:
      - { id: body, body: true, title: "Pneumonia in young children: outpatient treatment" }
  - { kind: evidence, id: ev, title: Recommendations }
  - kind: anatomy
    id: an
    title: Anatomy
    items:
      - { id: lungs, label: "Lungs", latin: "pulmones", select: ["TA98PULMONARY:male:whole"], view: front }
      - { id: ribs, label: "Ribs", latin: "costae", select: ["TA98BODY:A02.3.01.001"] }
links:
  - { from: 'box:indraw', to: lungs, type: shown-on-body }
  - { from: 'box:indraw', to: ribs, type: shown-on-body }
---

```mermaid
flowchart TD
  start["Child of 2 to 59 months with cough or difficult breathing"]
  ox["Measure oxygen; without an oximeter, judge by several signs"]
  danger{"Danger sign or low oxygen?"}
  hosp(["Urgent hospital care"])
  indraw{"Chest indrawing?"}
  am5(["Amoxicillin 40 mg/kg twice a day for 5 days, at home"])
  fast{"Fast breathing?"}
  none(["No pneumonia: no antibiotic"])
  hiv{"HIV rare in the area?"}
  am3(["Amoxicillin 40 mg/kg twice a day for 3 days"])
  am5b(["Amoxicillin 40 mg/kg twice a day for 5 days"])
  start --> ox
  ox --> danger
  danger -->|"yes"| hosp
  danger -->|"no"| indraw
  indraw -->|"yes"| am5
  indraw -->|"no"| fast
  fast -->|"no"| none
  fast -->|"yes"| hiv
  hiv -->|"yes"| am3
  hiv -->|"no"| am5b
```
