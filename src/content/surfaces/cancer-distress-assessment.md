---
title: "Following up a positive cancer distress screen"
license: nci-text
diagram:
  summary: "Use a psychosocial assessment to understand support needs and current coping strategies."
  topic: Cancer
  status: draft
  drafted: 2026-12-30
  conditions: [{ name: "Cancer-related distress" }]
  specialties: [Oncology, Psychology]
  systems: [Mental health]
  stages: [Screening, Follow-up]
  patients: [Adults]
  boxes:
    start: [nci-anxiety-distress-hp/positive]
    accept: [nci-anxiety-distress-hp/explain]
    explain: [nci-anxiety-distress-hp/explain]
    assess: [nci-anxiety-distress-hp/coping]
    coping: [nci-anxiety-distress-hp/coping]
    support: [nci-anxiety-distress-hp/coping]
columns:
  - kind: text
    id: tx
    title: Diagram
    items:
      - { id: body, body: true, title: "Following up a positive cancer distress screen" }
  - { kind: evidence, id: ev, title: Recommendations }
links: []
---

```mermaid
flowchart TD
  start["Distress identified during cancer care<br/>Offer psychosocial assessment"] --> accept{"Patient uncertain<br/>about assessment?"}
  accept -->|yes| explain["Explain the purpose and<br/>address concerns in plain language"]
  accept -->|no, agrees| assess["Explore the impact of cancer<br/>and available support"]
  explain -->|agrees| assess
  assess --> coping["Identify what already helps"]
  coping --> support["Discuss further support<br/>with the patient"]
```

Point at a box to see its supporting recommendation.

This follows a positive screen. The interview explores adjustment to illness beyond a numerical score.
