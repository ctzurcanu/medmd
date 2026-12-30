---
title: 'Preventive iron programmes for children'
license: cc-by-nc-sa-3.0-igo
diagram:
  summary: 'How local anaemia prevalence and age affect the daily and weekly options for children aged six months to twelve years.'
  topic: 'Children and adolescents'
  status: draft
  drafted: 2026-12-30
  conditions: [{ name: 'Anaemia' }, { name: 'Iron deficiency' }]
  specialties: [Paediatrics, Nutrition]
  systems: [Blood]
  stages: [Prevention]
  patients: [Infants, Children]
  boxes:
    start: [who-nutrition-2019/2D-safety]
    low: [who-nutrition-2019/2D-safety]
    treat: [who-nutrition-2019/2D-safety]
    population: [who-nutrition-2019/2D-daily, who-nutrition-2019/2D-weekly]
    daily: [who-nutrition-2019/2D-daily]
    age: [who-nutrition-2019/2D-weekly]
    week: [who-nutrition-2019/2D-weekly]
    skip: [who-nutrition-2019/2D-daily, who-nutrition-2019/2D-weekly]
    safe: [who-nutrition-2019/2D-safety]
columns:
  - kind: text
    id: tx
    title: Diagram
    items:
      - { id: body, body: true, title: 'Preventive iron programmes for children' }
  - { kind: evidence, id: ev, title: Recommendations }
links: []
---

```mermaid
flowchart TD
  start["Child aged 6 months to 12 years"] --> low{"Known anaemia?"}
  low -->|yes| treat(["Assess and treat the cause"])
  low -->|no| population{"Anaemia prevalence<br/>in this age group?"}
  population -->|40% or higher| daily["Daily iron programme<br/>Three consecutive months a year"]
  population -->|20% to below 40%| age{"At least 24 months?"}
  age -->|yes| week["Consider weekly iron<br/>Three months on, three off<br/>then repeat"]
  age -->|no| skip(["No routine iron programme<br/>under these criteria"])
  population -->|below 20%| skip
  daily --> safe(["Ensure malaria services<br/>in endemic areas"])
  week --> safe
```

Daily elemental iron amounts are 10–12.5 mg at 6–23 months, 30 mg at 24–59 months and 30–60 mg at 5–12 years. Weekly programmes use 25 mg at 24–59 months or 45 mg at 5–12 years. Weekly provision also meets the population threshold above 40%. Use one programme and check existing supplements.
