---
title: "Nutrition screening during outpatient cancer care"
license: nci-text
diagram:
  summary: "Screen before treatment and plan repeat assessments around treatment visits."
  topic: Cancer
  status: draft
  drafted: 2026-12-30
  conditions: [{ name: "Malnutrition" }]
  specialties: [Oncology, Nutrition]
  systems: [Digestive system]
  stages: [Screening, Follow-up]
  patients: [Adults]
  boxes:
    start: [nci-nutrition-hp/screen]
    risk: [nci-nutrition-hp/screen]
    refer: [nci-nutrition-hp/screen]
    schedule: [nci-nutrition-hp/timing]
    radiation: [nci-nutrition-hp/timing]
    chemo: [nci-nutrition-hp/timing]
    other: [nci-nutrition-hp/timing]
columns:
  - kind: text
    id: tx
    title: Diagram
    items:
      - { id: body, body: true, title: "Nutrition screening during outpatient cancer care" }
  - { kind: evidence, id: ev, title: Recommendations }
links: []
---

```mermaid
flowchart TD
  start["Use a validated nutrition screen<br/>before cancer treatment"] --> risk{"At risk of malnutrition?"}
  risk -->|yes| refer["Consider assessment<br/>by a registered dietitian"]
  risk -->|no| schedule["Plan repeat screening"]
  refer --> schedule
  schedule -->|radiotherapy| radiation["For example, weekly"]
  schedule -->|chemotherapy| chemo["For example,<br/>every 2–3 weeks"]
  schedule -->|surgery or follow-up| other["Before surgery and<br/>at follow-up visits"]
```

Point at a box to see its supporting recommendation.

Intervals are examples for outpatient care. Match repeat screening to the patient’s treatment schedule.
