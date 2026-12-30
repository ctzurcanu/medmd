---
title: "Choosing topical care for itching in cancer"
license: nci-text
diagram:
  summary: "Distinguish dry skin from inflammatory causes before considering a topical steroid."
  topic: Cancer
  status: draft
  drafted: 2026-12-30
  conditions: [{ name: "Pruritus" }]
  specialties: [Oncology, Dermatology]
  systems: [Skin]
  stages: [Treatment]
  patients: [Adults]
  boxes:
    start: [nci-pruritus-hp/exam]
    dry: [nci-pruritus-hp/emollient]
    soften: [nci-pruritus-hp/emollient]
    inflamed: [nci-pruritus-hp/steroid]
    steroid: [nci-pruritus-hp/steroid]
    avoid: [nci-pruritus-hp/steroid]
columns:
  - kind: text
    id: tx
    title: Diagram
    items:
      - { id: body, body: true, title: "Choosing topical care for itching in cancer" }
  - { kind: evidence, id: ev, title: Recommendations }
links: []
---

```mermaid
flowchart TD
  start["Itching during cancer care<br/>Review skin, medicines and irritants"] --> dry{"Dry skin contributing?"}
  dry -->|yes| soften["Apply an emollient 2–3 times daily<br/>and after bathing"]
  dry -->|no| inflamed{"Dermatitis or another<br/>inflammatory cause?"}
  soften --> inflamed
  inflamed -->|yes| steroid["Consider a topical corticosteroid"]
  inflamed -->|no| avoid["Avoid routine topical steroids"]
```

Point at a box to see its supporting recommendation.

This chart covers topical treatment after assessment. Persistent itching can also reflect systemic disease or a medication effect.
