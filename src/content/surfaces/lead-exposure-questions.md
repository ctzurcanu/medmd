---
title: 'Lead: where could it come from?'
license: cdc-public-domain
diagram:
  summary: 'Paint, pipes, work, pots, remedies.'
  topic: Emergencies and surgery
  anamnesis: "Habits, home, work and travel"
  status: draft
  drafted: 2026-12-29
  conditions: [{ name: 'Lead poisoning' }, { name: 'Environmental exposure' }]
  specialties: [Paediatrics, General practice, Occupational medicine]
  systems: [Whole body]
  stages: [Screening, Prevention]
  patients: [Children, Adults]
  boxes:
    home_: [atsdr-lead-2023/home]
    fix: [atsdr-lead-2023/home]
    water_: [atsdr-lead-2023/water]
    work_: [atsdr-lead-2023/work]
    hobby_: [atsdr-lead-2023/hobby]
    pot_: [atsdr-lead-2023/pot]
    kid_: [atsdr-lead-2023/kid]
    abroad_: [atsdr-lead-2023/abroad]
    any: none
    test_: none
    again: none
columns:
  - kind: text
    id: tx
    title: Diagram
    items:
      - { id: body, body: true, title: 'Lead: where could it come from?' }
  - { kind: evidence, id: ev, title: Recommendations }
links: []
---

```mermaid
flowchart TD
  home_["Old house? Paint that peels?<br/>School or childminder too?"] --> fix["Repairs or sanding<br/>going on?"]
  fix --> water_["Old pipes? Which water for<br/>baby milk?"]
  water_ --> work_["Work with batteries, metal, paint,<br/>building? Clothes washed at home?"]
  work_ --> hobby_["Fishing weights, shooting,<br/>coloured glass?"]
  hobby_ --> pot_["Glazed pots, herbal or Ayurvedic<br/>remedies, eye cosmetics, spices?"]
  pot_ --> kid_["Child puts paint or earth in the mouth?<br/>Playmate with lead?"]
  kid_ --> abroad_["Lived in another<br/>country?"]
  abroad_ --> any{"Any<br/>yes?"}
  any -->|yes| test_["Measure lead<br/>in blood"]
  any -->|no| again["Ask again when home<br/>or job changes"]
  click test_ "/diagrams/lead-children"
  click work_ "/diagrams/exposure-history"
```

Point at a box to see the recommendation behind it.

Batteries, spices, eating earth and testing after any yes are general knowledge.
