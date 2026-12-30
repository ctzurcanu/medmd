---
title: 'Iron-containing powders for children’s food'
license: cc-by-nc-sa-3.0-igo
diagram:
  summary: 'When anaemia prevalence supports adding micronutrients to food at the point of use.'
  topic: 'Children and adolescents'
  status: draft
  drafted: 2026-12-30
  conditions: [{ name: 'Anaemia' }, { name: 'Iron deficiency' }]
  specialties: [Paediatrics, Nutrition]
  systems: [Blood]
  stages: [Prevention]
  patients: [Infants, Children]
  boxes:
    start: [who-nutrition-2019/2D-powder, who-nutrition-2019/2D-school]
    age: [who-nutrition-2019/2D-powder, who-nutrition-2019/2D-school]
    infant: [who-nutrition-2019/2D-powder]
    child: [who-nutrition-2019/2D-school]
    rate: [who-nutrition-2019/2D-school, who-nutrition-2019/2D-powder]
    eligible: [who-nutrition-2019/2D-school, who-nutrition-2019/2D-powder]
    other: [who-nutrition-2019/2D-school, who-nutrition-2019/2D-powder]
    goal: [who-wasting-2023/D4]
columns:
  - kind: text
    id: tx
    title: Diagram
    items:
      - { id: body, body: true, title: 'Iron-containing powders for children’s food' }
  - { kind: evidence, id: ev, title: Recommendations }
links: []
---

```mermaid
flowchart TD
  start["Planning fortification with<br/>iron-containing powders"] --> age{"Child’s age?"}
  age -->|6–23 months| infant["Use anaemia prevalence under 2<br/>or under 5 if unavailable"]
  age -->|2–12 years| child["Use local child anaemia data<br/>for the school-age population"]
  infant --> rate{"At least 20%?"}
  child --> rate
  rate -->|yes| eligible["Offer powders with food<br/>Programme target of 90 doses<br/>over six months"]
  rate -->|no| other(["Threshold for this programme<br/>is not met"])
  eligible --> goal(["Use for iron status<br/>and anaemia prevention"])
```

Introduce powder with complementary food from six months. Check for overlapping iron interventions. The goal is to reduce anaemia. WHO advises against using powders specifically to prevent wasting at 6–23 months.
