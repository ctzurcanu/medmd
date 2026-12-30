---
title: "Support after a death from cancer"
license: nci-text
diagram:
  summary: "Match bereavement support to current distress, risk factors and persistent impairment."
  topic: Cancer
  status: draft
  drafted: 2026-12-30
  conditions: [{ name: "Bereavement" }, { name: "Prolonged grief" }]
  specialties: [Palliative care, Psychology]
  systems: [Mental health]
  stages: [Treatment]
  patients: [Adults]
  boxes:
    start: [nci-bereavement-hp/course]
    course: [nci-bereavement-hp/course]
    distress: [nci-bereavement-hp/prevention]
    targeted: [nci-bereavement-hp/prevention]
    risk: [nci-bereavement-hp/prevention]
    formal: [nci-bereavement-hp/grief]
    ongoing: [nci-bereavement-hp/grief]
columns:
  - kind: text
    id: tx
    title: Diagram
    items:
      - { id: body, body: true, title: "Support after a death from cancer" }
  - { kind: evidence, id: ev, title: Recommendations }
links: []
---

```mermaid
flowchart TD
  start["Bereaved adult after<br/>a death from cancer"] --> course{"Complicated grief identified?"}
  course -->|yes| formal["Discuss grief-focused<br/>psychological treatment"]
  formal -->|persistent problems| ongoing["Consider longer-term care"]
  course -->|no| distress{"Current needs?"}
  distress -->|significant distress| targeted["Offer support for current distress"]
  distress -->|known risk factors| risk["Consider targeted<br/>preventive support"]
```

Point at a box to see its supporting recommendation.

This describes one model of support. It does not diagnose prolonged grief or set a time limit on ordinary bereavement.
