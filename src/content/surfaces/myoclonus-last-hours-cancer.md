---
title: "New muscle jerks in the last days of cancer"
license: nci-text
diagram:
  summary: "Consider metabolic and drug causes and weigh whether to switch opioids in the final hours."
  topic: Cancer
  status: draft
  drafted: 2026-12-30
  conditions: [{ name: "Myoclonus" }, { name: "Advanced cancer" }]
  specialties: [Oncology, Palliative care]
  systems: [Nervous system]
  stages: [Treatment]
  patients: [Adults]
  boxes:
    start: [nci-last-days-hp/jerks]
    cause: [nci-last-days-hp/jerks]
    opioid: [nci-last-days-hp/management]
    imminent: [nci-last-days-hp/management]
    switch: [nci-last-days-hp/management]
    comfort: [nci-last-days-hp/management]
columns:
  - kind: text
    id: tx
    title: Diagram
    items:
      - { id: body, body: true, title: "New muscle jerks in the last days of cancer" }
  - { kind: evidence, id: ev, title: Recommendations }
links: []
---

```mermaid
flowchart TD
  start["New brief muscle jerks<br/>in the last days of life"] --> cause["Review metabolic changes<br/>and medicines"]
  cause --> opioid{"Opioid implicated?"}
  opioid -->|yes| imminent{"Death rapidly approaching?"}
  imminent -->|yes| comfort["Consider treating the jerks directly<br/>for comfort in the final hours"]
  imminent -->|no| switch["Consider changing the opioid<br/>with the palliative care team"]
```

Point at a box to see its supporting recommendation.

The decision concerns myoclonus near death. The [opioid rotation pathway](../cancer-opioid-rotation/) covers broader reasons for changing treatment.
