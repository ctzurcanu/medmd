---
title: "Planning dental treatment before chemotherapy"
license: nci-text
diagram:
  summary: "Coordinate cancer treatment timing and the scope of dental care."
  topic: Cancer
  status: draft
  drafted: 2026-12-30
  conditions: [{ name: "Oral complications of cancer treatment" }]
  specialties: [Oncology, Dentistry]
  systems: [Digestive system]
  stages: [Prevention, Treatment]
  patients: [Adults]
  boxes:
    start: [nci-oral-complications-hp/coordination]
    exchange: [nci-oral-complications-hp/coordination]
    time: [nci-oral-complications-hp/full]
    full: [nci-oral-complications-hp/full]
    partial: [nci-oral-complications-hp/limited]
columns:
  - kind: text
    id: tx
    title: Diagram
    items:
      - { id: body, body: true, title: "Planning dental treatment before chemotherapy" }
  - { kind: evidence, id: ev, title: Recommendations }
  - kind: anatomy
    id: an
    title: Anatomy
    items:
      - { id: teeth, label: Teeth, select: ['ZA:collection:Teeth'], view: front }
links:
  - { from: 'box:start', to: teeth, type: shown-on-body }
---

```mermaid
flowchart TD
  start["Chemotherapy planned<br/>Review oral and dental disease"] --> exchange["Share the cancer schedule and<br/>time needed for dental care"]
  exchange --> time{"Enough time to complete<br/>dental treatment?"}
  time -->|yes| full["Address all identified<br/>dental disease before treatment"]
  time -->|no| partial["Consider a partial protocol<br/>with the dental team"]
```

Point at a box to see its supporting recommendation.

The partial approach has limited supporting evidence. This decision concerns dental disease before treatment. See also [mouth sores during cancer treatment](../mouth-sores-cancer-treatment/).
