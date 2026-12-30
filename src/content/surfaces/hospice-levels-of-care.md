---
title: "Choosing a level of hospice care in the US"
license: nci-text
diagram:
  summary: "Match symptom control, crisis care and temporary caregiver needs to hospice services."
  topic: Cancer
  status: draft
  drafted: 2026-12-30
  conditions: [{ name: "Advanced cancer" }]
  specialties: [Oncology, Palliative care]
  systems: [Whole body]
  stages: [Treatment, Follow-up]
  patients: [Adults]
  boxes:
    start: [nci-hospice-hp/routine]
    symptoms: [nci-hospice-hp/routine]
    routine: [nci-hospice-hp/routine]
    home: [nci-hospice-hp/continuous]
    continuous: [nci-hospice-hp/continuous]
    inpatient: [nci-hospice-hp/inpatient]
    reassess: [nci-hospice-hp/inpatient]
    breakneeded: [nci-hospice-hp/respite]
    respite: [nci-hospice-hp/respite]
columns:
  - kind: text
    id: tx
    title: Diagram
    items:
      - { id: body, body: true, title: "Choosing a level of hospice care in the US" }
  - { kind: evidence, id: ev, title: Recommendations }
links: []
---

```mermaid
flowchart TD
  start["Person receiving hospice care<br/>in the United States"] --> symptoms{"Symptoms controlled?"}
  symptoms -->|yes| breakneeded{"Temporary caregiver<br/>relief needed?"}
  breakneeded -->|yes| respite["Discuss respite care"]
  breakneeded -->|no| routine["Routine hospice care"]
  symptoms -->|no| home{"Can intensive support<br/>manage the crisis at home?"}
  home -->|yes| continuous["Consider temporary<br/>continuous home care"]
  home -->|no| inpatient["General inpatient care<br/>for symptom control"]
  inpatient --> reassess["Reassess daily and step down<br/>when stable"]
```

Point at a box to see its supporting recommendation.

Continuous home care is a short-term response to a crisis. Routine hospice does not provide round-the-clock personal care.
