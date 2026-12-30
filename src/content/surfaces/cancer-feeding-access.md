---
title: "Choosing feeding access in cancer care"
license: nci-text
diagram:
  summary: "Weigh aspiration risk against the anticipated duration of tube feeding."
  topic: Cancer
  status: draft
  drafted: 2026-12-30
  conditions: [{ name: "Malnutrition" }]
  specialties: [Oncology, Nutrition]
  systems: [Digestive system]
  stages: [Treatment]
  patients: [Adults]
  boxes:
    start: [nci-nutrition-hp/aspiration]
    high: [nci-nutrition-hp/aspiration]
    intravenous: [nci-nutrition-hp/aspiration]
    duration: [nci-nutrition-hp/short-term]
    aspiration: [nci-nutrition-hp/short-term]
    jejunal: [nci-nutrition-hp/short-term]
    nasal: [nci-nutrition-hp/short-term]
    direct: [nci-nutrition-hp/long-term]
columns:
  - kind: text
    id: tx
    title: Diagram
    items:
      - { id: body, body: true, title: "Choosing feeding access in cancer care" }
  - { kind: evidence, id: ev, title: Recommendations }
  - kind: anatomy
    id: an
    title: Anatomy
    items:
      - { id: stomach, label: Stomach, select: ['ZA:Stomach'], view: front }
links:
  - { from: 'box:nasal', to: stomach, type: shown-on-body }
---

```mermaid
flowchart TD
  start["Nutrition support indicated<br/>Review aspiration risk"] --> high{"Very high risk?"}
  high -->|yes| intravenous["Reassess enteral safety<br/>Consider parenteral nutrition"]
  high -->|no| duration{"Expected duration<br/>of tube feeding?"}
  duration -->|under 2 weeks| aspiration{"Aspiration concern?"}
  aspiration -->|yes| jejunal["Consider nasojejunal feeding"]
  aspiration -->|no| nasal["Consider a nasogastric<br/>or nasoduodenal tube"]
  duration -->|over 4 weeks| direct["Plan direct enteral access"]
```

Point at a box to see its supporting recommendation.

The source gives no single route for two to four weeks. Tumour location, mucositis and other treatment effects can limit the use of a nasal tube.
