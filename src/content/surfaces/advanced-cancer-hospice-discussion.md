---
title: "Discussing hospice in advanced cancer in the US"
license: nci-text
diagram:
  summary: "Clarify prognosis, treatment goals and resuscitation preferences before referral."
  topic: Cancer
  status: draft
  drafted: 2026-12-30
  conditions: [{ name: "Advanced cancer" }]
  specialties: [Oncology, Palliative care]
  systems: [Whole body]
  stages: [Treatment, Follow-up]
  patients: [Adults]
  boxes:
    start: [nci-hospice-hp/comfort]
    wishes: [nci-hospice-hp/comfort]
    prognosis: [nci-hospice-hp/prognosis]
    discuss: [nci-hospice-hp/prognosis]
    code: [nci-hospice-hp/resuscitation]
    clarify: [nci-hospice-hp/resuscitation]
columns:
  - kind: text
    id: tx
    title: Diagram
    items:
      - { id: body, body: true, title: "Discussing hospice in advanced cancer in the US" }
  - { kind: evidence, id: ev, title: Recommendations }
links: []
---

```mermaid
flowchart TD
  start["Advanced cancer in the US<br/>Review care goals"] --> wishes{"Priority is comfort, without<br/>treatment aimed only at<br/>prolonging life?"}
  wishes -->|yes| prognosis{"Estimated survival up to<br/>6 months on the usual course?"}
  prognosis -->|yes| discuss["Discuss hospice with the<br/>patient and family"]
  discuss --> code{"Resuscitation requested?"}
  code -->|yes| clarify["Clarify preferences<br/>A do-not-resuscitate order<br/>is not required"]
```

Point at a box to see its supporting recommendation.

These are prompts for a referral discussion. They do not establish programme enrolment or coverage. Treatment to relieve symptoms can remain an important part of care.
