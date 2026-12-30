---
title: "Consent and weight stigma during an adult assessment"
license: cc-by-4.0
diagram:
  summary: "Address the presenting concern first, ask what the patient wants to discuss and look for distress related to weight stigma."
  topic: Metabolism and weight
  status: draft
  drafted: 2026-12-30
  conditions: [{ name: "Obesity" }]
  specialties: [General practice, Nutrition]
  systems: [Endocrine system]
  stages: [Diagnosis, Follow-up]
  patients: [Adults]
  boxes:
    start: [ar-adult-obesity-2023/r03]
    talk: [ar-adult-obesity-2023/r03]
    respect: [ar-adult-obesity-2023/r03]
    review: [ar-adult-obesity-2023/r05]
    measurements: [ar-adult-obesity-2023/r03, ar-adult-obesity-2023/r06]
    measure: [ar-adult-obesity-2023/r06]
    distress: [ar-adult-obesity-2023/r04]
    support: [ar-adult-obesity-2023/r04]
columns:
  - kind: text
    id: tx
    title: Diagram
    items:
      - { id: body, body: true, title: "Consent and weight stigma during an adult assessment" }
  - { kind: evidence, id: ev, title: Recommendations }
links: []
---

```mermaid
flowchart TD
  start["Address the presenting problem<br/>Consider all plausible causes"] --> talk{"Patient wants to<br/>discuss weight?"}
  talk -->|no| respect["Respect their preference<br/>Focus on the presenting concern"]
  talk -->|yes| review["Explore health effects,<br/>circumstances and goals"]
  review --> measurements{"Consent to measurement?"}
  measurements -->|yes| measure["Estimate adiposity privately<br/>using BMI and waist size"]
  measurements -->|no| respect
  review --> distress{"Distress related<br/>to stigma?"}
  distress -->|yes| support["Offer mental health review<br/>when needed"]
```

Point at a box to see its supporting recommendation.

Argentina’s national panel recommends asking separately about discussion and measurement. Agree on any repeat measurements with the patient.
