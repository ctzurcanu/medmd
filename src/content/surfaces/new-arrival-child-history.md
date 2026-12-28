---
title: 'A child new in the country: what to ask'
license: ogl-3.0
diagram:
  summary: 'Growth, vaccinations, senses, and the journey.'
  topic: Children and adolescents
  anamnesis: Children and adolescents
  status: draft
  drafted: 2026-12-28
  conditions: [{ name: 'Emigrants and immigrants' }, { name: 'Child health' }]
  specialties: [Paediatrics, General practice]
  systems: [Whole body]
  stages: [Screening, Prevention]
  patients: [Children, Adolescents]
  boxes:
    start: [ohid-child-2021/int]
    who_: [ohid-child-2021/safe]
    ill: none
    vac_: [ohid-child-2021/vac]
    grow_: [ohid-child-2021/grow, ohid-child-2021/def]
    sens_: [ohid-child-2021/sens]
    dis_: [ohid-child-2021/dis]
    trip: [ohid-child-2021/safe]
    prot: none
    mal: none
    reg: none
columns:
  - kind: text
    id: tx
    title: Diagram
    items:
      - { id: body, body: true, title: 'A child new in the country: what to ask' }
  - { kind: evidence, id: ev, title: Recommendations }
links: []
---

```mermaid
flowchart TD
  start["Trained interpreter,<br/>never the child"] --> who_{"Who came with<br/>the child?"}
  who_ -->|"nobody, or unclear"| prot["Child protection<br/>today"]
  who_ -->|the family| ill{"Fever or ill<br/>now?"}
  prot --> ill
  ill -->|yes| mal["From a malaria country:<br/>test today"]
  ill -->|no| vac_["Vaccination papers? If none,<br/>vaccinate as if none"]
  mal --> vac_
  vac_ --> grow_["Eats enough? Weigh and measure;<br/>pale, tired: blood test"]
  grow_ --> sens_["Teeth, sight, hearing;<br/>newborn tests done?"]
  sens_ --> dis_["Speech, learning, movement: any worry<br/>or diagnosis from before?"]
  dis_ --> trip["The journey: what was hard?<br/>Sleep, fears, bed-wetting?"]
  trip --> reg["Family doctor, school,<br/>dentist"]
  click mal "/diagrams/travel-fever-history"
  click trip "/diagrams/refugee-mental-health-questions"
```

Point at a box to see the recommendation behind it.

For the United Kingdom. The malaria test and vaccinating without papers are general knowledge.
