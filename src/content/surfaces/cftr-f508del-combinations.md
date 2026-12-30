---
title: "CFTR combinations for two copies of F508del in Argentina"
license: cc-by-4.0
diagram:
  summary: "Check how the national panel graded two separate add-on treatments for cystic fibrosis in its stated age groups."
  topic: Lungs and breathing
  status: draft
  drafted: 2026-12-30
  conditions: [{ name: "Cystic fibrosis" }]
  specialties: [Pulmonology, Clinical genetics]
  systems: [Respiratory system]
  stages: [Treatment]
  patients: [Children, Adolescents, Adults]
  boxes:
    start: [ar-cftr-modulators-2023/r03, ar-cftr-modulators-2023/r04, ar-cftr-modulators-2023/r07, ar-cftr-modulators-2023/r08]
    dual: [ar-cftr-modulators-2023/r03, ar-cftr-modulators-2023/r04]
    younger: [ar-cftr-modulators-2023/r03]
    older: [ar-cftr-modulators-2023/r04]
    triple: [ar-cftr-modulators-2023/r07, ar-cftr-modulators-2023/r08]
    youngtriple: [ar-cftr-modulators-2023/r07]
    oldertriple: [ar-cftr-modulators-2023/r08]
columns:
  - kind: text
    id: tx
    title: Diagram
    items:
      - { id: body, body: true, title: "CFTR combinations for two copies of F508del in Argentina" }
  - { kind: evidence, id: ev, title: Recommendations }
  - kind: anatomy
    id: an
    title: Anatomy
    items:
      - { id: lungs, label: Lungs, select: ['TA98PULMONARY:male:whole'], view: front }
links:
  - { from: 'box:start', to: lungs, type: shown-on-body }
---

```mermaid
flowchart TD
  start{"Cystic fibrosis with two F508del copies<br/>Which add-on combination is<br/>under specialist review?"}
  start -->|lumacaftor and ivacaftor| dual{"Age in the 2023 guidance?"}
  dual -->|6–11 years| younger["Conditional support<br/>Low certainty"]
  dual -->|older than 12| older["Conditional support<br/>Moderate certainty"]
  start -->|elexacaftor, tezacaftor and ivacaftor| triple{"Age in the 2023 guidance?"}
  triple -->|6–11 years| youngtriple["Conditional support<br/>Very low certainty"]
  triple -->|older than 12| oldertriple["Strong support<br/>High certainty"]
```

Point at a box to see its supporting recommendation.

Argentina’s 2023 panel compared each regimen with standard care alone. The text leaves age 12 unspecified. This chart does not rank the combinations or determine current eligibility. A cystic fibrosis specialist should check the current label.
