---
title: "Assessing post-traumatic stress during cancer survivorship"
license: nci-text
diagram:
  summary: "Recognise delayed symptoms and distinguish trauma-related distress from overlapping conditions."
  topic: Cancer
  status: draft
  drafted: 2026-12-30
  conditions: [{ name: "Cancer-related post-traumatic stress" }]
  specialties: [Oncology, Psychiatry]
  systems: [Mental health]
  stages: [Diagnosis, Follow-up]
  patients: [Adults]
  boxes:
    start: [nci-ptsd-hp/timing]
    symptoms: [nci-ptsd-hp/timing]
    later: [nci-ptsd-hp/timing]
    review: [nci-ptsd-hp/review]
    tool: [nci-ptsd-hp/diagnosis]
    other: [nci-ptsd-hp/comorbidity]
columns:
  - kind: text
    id: tx
    title: Diagram
    items:
      - { id: body, body: true, title: "Assessing post-traumatic stress during cancer survivorship" }
  - { kind: evidence, id: ev, title: Recommendations }
links: []
---

```mermaid
flowchart TD
  start["Person living with or beyond cancer"] --> symptoms{"Intrusions, avoidance<br/>or heightened arousal?"}
  symptoms -->|no| later["Remain alert for delayed symptoms<br/>during follow-up"]
  symptoms -->|yes| review["Review triggers, severity, duration<br/>and adjustment to illness"]
  review --> tool["Use a validated assessment<br/>if PTSD is suspected"]
  tool --> other["Check for depression, anxiety<br/>and substance use problems"]
```

Point at a box to see its supporting recommendation.

PTSD means post-traumatic stress disorder. These symptoms can have several explanations and do not establish PTSD on their own.
