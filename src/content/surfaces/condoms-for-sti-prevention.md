---
title: "Selecting an external condom for STI prevention"
license: cdc-public-domain
diagram:
  summary: "How latex sensitivity, material and lubricant choice affect protection."
  topic: Sexual health
  status: draft
  drafted: 2026-12-30
  conditions: [{ name: "Sexually transmitted infections" }]
  specialties: ["General practice", "Sexual health"]
  systems: ["Reproductive system"]
  stages: ["Prevention"]
  patients: ["Adults"]
  boxes:
    aim: [cdc-clinical-primary-2021/limits]
    latex: [cdc-clinical-primary-2021/material]
    poly: [cdc-clinical-primary-2021/material]
    standard: [cdc-clinical-primary-2021/material]
    date: [cdc-clinical-primary-2021/timing]
    before: [cdc-clinical-primary-2021/timing]
    lube: [cdc-clinical-primary-2021/lubricant]
columns:
  - kind: text
    id: tx
    title: Diagram
    items:
      - { id: body, body: true, title: "Selecting an external condom for STI prevention" }
  - { kind: evidence, id: ev, title: Recommendations }
links: []
---

```mermaid
flowchart TD
  aim["STI protection needed, even if using other contraception"]
  latex{"Latex sensitivity?"}
  poly["Consider polyurethane"]
  standard["Choose a latex condom"]
  date["Check expiry and use a new condom each time"]
  before["Use before sexual contact and handle carefully"]
  lube["Ensure adequate lubrication<br/>Use water or silicone based products with latex"]
  aim --> latex
  latex -->|Yes| poly
  latex -->|No| standard
  standard --> date
  poly --> date
  date --> before
  before --> lube
```

Natural membrane condoms are unsuitable for STI prevention. Non-barrier contraception does not protect against STIs. Condoms reduce risk from skin contact only where they cover the affected area.
