---
title: 'Vitamin A prevention before six months'
license: cc-by-nc-sa-3.0-igo
diagram:
  summary: 'When a newborn programme can consider one dose and how this differs from routine prevention in later infancy.'
  topic: 'Pregnancy and newborn'
  status: draft
  drafted: 2026-12-30
  conditions: [{ name: 'Vitamin A deficiency' }]
  specialties: [Obstetrics, Paediatrics]
  systems: [Whole body]
  stages: [Prevention]
  patients: [Newborns, Infants]
  boxes:
    start: [who-maternal-2025/vitamin-A-newborn]
    birth: [who-maternal-2025/vitamin-A-newborn]
    skip: [who-maternal-2025/vitamin-A-newborn, who-nutrition-2019/1E]
    data: [who-maternal-2025/vitamin-A-setting]
    avoid: [who-maternal-2025/vitamin-A-newborn]
    mortality: [who-maternal-2025/vitamin-A-setting]
    low: [who-maternal-2025/vitamin-A-setting]
    consider: [who-maternal-2025/vitamin-A-newborn]
columns:
  - kind: text
    id: tx
    title: Diagram
    items:
      - { id: body, body: true, title: 'Vitamin A prevention before six months' }
  - { kind: evidence, id: ev, title: Recommendations }
links: []
---

```mermaid
flowchart TD
  start["Considering vitamin A for<br/>population prevention"] --> birth{"First three days<br/>after birth?"}
  birth -->|no| skip(["No routine preventive dose<br/>before six months"])
  birth -->|yes| data{"Reliable local data<br/>from the past 5 years?"}
  data -->|no| avoid(["No routine newborn dose"])
  data -->|yes| mortality{"Infant mortality above<br/>50 per 1000 live births?"}
  mortality -->|no| avoid
  mortality -->|yes| low{"Over 10% of pregnant<br/>women have low retinol?"}
  low -->|no| avoid
  low -->|yes| consider(["Programme may consider one<br/>oral dose of 50 000 IU<br/>in the first three days"])
```

The maternal survey threshold is serum retinol below 0.70 µmol/L. The exception is a population programme decision and requires both criteria. [Preterm micronutrients](../preterm-micronutrients/) are a different indication.
