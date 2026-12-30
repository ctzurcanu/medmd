---
title: "Assessing family caregiver burden in cancer care"
license: nci-text
diagram:
  summary: "Review the workload and well-being of caregivers at diagnosis, emergency visits and care transitions."
  topic: Cancer
  status: draft
  drafted: 2026-12-30
  conditions: [{ name: "Caregiver burden" }]
  specialties: [Oncology, Palliative care]
  systems: [Mental health]
  stages: [Screening, Follow-up]
  patients: [Adults]
  boxes:
    start: [nci-family-caregivers-hp/timing]
    timing: [nci-family-caregivers-hp/timing]
    any: [nci-family-caregivers-hp/timing]
    complete: [nci-family-caregivers-hp/timing]
    burden: [nci-family-caregivers-hp/burden]
    risk: [nci-family-caregivers-hp/services]
    support: [nci-family-caregivers-hp/services]
columns:
  - kind: text
    id: tx
    title: Diagram
    items:
      - { id: body, body: true, title: "Assessing family caregiver burden in cancer care" }
  - { kind: evidence, id: ev, title: Recommendations }
links: []
---

```mermaid
flowchart TD
  start["Family caregiver of a person with cancer"] --> timing{"Diagnosis, emergency visit<br/>or major care transition?"}
  timing -->|yes| complete["Prioritise a comprehensive<br/>caregiver assessment"]
  timing -->|no| any["Other visits can also be used<br/>for assessment"]
  complete --> burden["Review tasks, time spent caring<br/>and the caregiver’s experience"]
  any --> burden
  burden --> risk{"Physical or mental<br/>health concerns?"}
  risk -->|yes| support["Plan additional support"]
```

Point at a box to see its supporting recommendation.

The caregiver can have needs of their own. This chart concerns informal care during cancer treatment and follow-up.
