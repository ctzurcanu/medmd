---
title: 'Illnesses in the family: what to ask'
license: cdc-public-domain
diagram:
  summary: 'Who, what, and at what age.'
  topic: Cancer
  anamnesis: Family history
  status: draft
  drafted: 2026-12-28
  conditions: [{ name: 'Genetic predisposition to disease' }]
  specialties: [General practice, Medical genetics]
  systems: [Whole body]
  stages: [Prevention, Screening]
  patients: [Adults]
  boxes:
    start: [cdc-family-2026/who]
    what: [cdc-family-2026/what]
    flag: [cdc-family-2026/what]
    can: [cdc-family-2026/can]
    heart: [cdc-family-2026/heart]
    dm: [cdc-family-2026/dm, cdc-family-2026/iron]
    bone: [cdc-family-2026/bone]
    gen: [cdc-family-2026/can]
    ear: [cdc-family-2026/heart, cdc-family-2026/dm, cdc-family-2026/bone, cdc-family-2026/iron]
    up: [cdc-family-2026/up]
columns:
  - kind: text
    id: tx
    title: Diagram
    items:
      - { id: body, body: true, title: 'Illnesses in the family: what to ask' }
  - { kind: evidence, id: ev, title: Recommendations }
links: []
---

```mermaid
flowchart TD
  start["Draw the family: both sides,<br/>three generations"] --> what["For each: which illness, at what age,<br/>age and cause of death, origin"]
  what --> flag{"What stands<br/>out?"}
  flag -->|cancer| can["Bowel or breast before 50, ovary,<br/>breast in a man"]
  flag -->|heart| heart["Heart attack at a young age,<br/>LDL over 190"]
  flag -->|"diabetes, iron"| dm["In a parent, brother<br/>or sister"]
  flag -->|bones| bone["Broken hip<br/>in a parent"]
  can --> gen["Genetic advice;<br/>screening earlier"]
  heart --> ear["Test earlier<br/>than usual"]
  dm --> ear
  bone --> ear
  gen --> up["Write it down; ask again<br/>every few years"]
  ear --> up
  flag -->|nothing| up
```

Point at a box to see the recommendation behind it.

Three generations and the drawing are general knowledge. Adopted people may not know their family history: ask without pressure.
