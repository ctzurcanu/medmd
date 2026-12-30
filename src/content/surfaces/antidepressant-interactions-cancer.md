---
title: "Reviewing antidepressant interactions in cancer care"
license: nci-text
diagram:
  summary: "Check for tamoxifen and other medicines that can affect antidepressant selection."
  topic: Cancer
  status: draft
  drafted: 2026-12-30
  conditions: [{ name: "Depression" }, { name: "Cancer" }]
  specialties: [Oncology, Psychiatry]
  systems: [Mental health, Nervous system]
  stages: [Treatment]
  patients: [Adults]
  boxes:
    start: [nci-depression-hp/medicines]
    tamoxifen: [nci-depression-hp/tamoxifen]
    limit: [nci-depression-hp/tamoxifen]
    sedation: [nci-depression-hp/sedatives]
    avoid: [nci-depression-hp/sedatives]
    history: [nci-depression-hp/history]
columns:
  - kind: text
    id: tx
    title: Diagram
    items:
      - { id: body, body: true, title: "Reviewing antidepressant interactions in cancer care" }
  - { kind: evidence, id: ev, title: Recommendations }
links: []
---

```mermaid
flowchart TD
  start["Antidepressant under consideration<br/>Review all medicines"] --> tamoxifen{"Taking tamoxifen?"}
  tamoxifen -->|yes| limit["Avoid paroxetine and duloxetine<br/>Review CYP2D6 interactions"]
  tamoxifen -->|no| sedation{"Other sedating medicines?"}
  limit --> sedation
  sedation -->|yes| avoid["Avoid adding a highly<br/>sedating antidepressant if possible"]
  avoid --> history["Review previous benefit and harms<br/>before choosing a medicine"]
  sedation -->|no| history
```

Point at a box to see its supporting recommendation.

This interaction check assumes the team has already assessed depression and is considering a new prescription. It does not cover changing an established regimen.
