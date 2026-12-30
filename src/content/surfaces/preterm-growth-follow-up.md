---
title: "Growth checks after preterm birth"
license: cc-by-4.0
diagram:
  summary: "Use corrected age and birth weight to plan monitoring and decide when a growth pattern needs specialist review."
  topic: Pregnancy and newborn
  status: draft
  drafted: 2026-12-30
  conditions: [{ name: "Preterm birth" }, { name: "Growth faltering" }]
  specialties: [Paediatrics, Nutrition]
  systems: [Whole body]
  stages: [Follow-up]
  patients: [Infants, Children]
  boxes:
    start: [ar-preterm-follow-up-2023/r51]
    birth: [ar-preterm-follow-up-2023/r52, ar-preterm-follow-up-2023/r53]
    two: [ar-preterm-follow-up-2023/r52]
    three: [ar-preterm-follow-up-2023/r53]
    intake: [ar-preterm-follow-up-2023/r54]
    curve: [ar-preterm-follow-up-2023/r55]
    first: [ar-preterm-follow-up-2023/r55]
    second: [ar-preterm-follow-up-2023/r56]
columns:
  - kind: text
    id: tx
    title: Diagram
    items:
      - { id: body, body: true, title: "Growth checks after preterm birth" }
  - { kind: evidence, id: ev, title: Recommendations }
links: []
---

```mermaid
flowchart TD
  start["Plot weight, length or height<br/>and head size by corrected age"] --> intake["Review nutrient intake<br/>at growth checks"]
  intake --> curve{"Any curve persistently below<br/>the third centile, flattening<br/>or slowing?"}
  curve -->|yes| first["Assess possible medical causes<br/>in primary care"]
  first --> second["Refer for specialist review"]
  curve -->|no| birth{"Birth weight?"}
  birth -->|below 1,000 g| three["Track growth to at least<br/>3 years corrected age"]
  birth -->|1,000 g or more| two["Track growth to at least<br/>2 years corrected age"]
```

Point at a box to see its supporting recommendation.

Argentina’s suggested minimum monitoring periods apply regardless of referral. Judge trends over serial measurements.
