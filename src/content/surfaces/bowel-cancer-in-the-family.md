---
title: 'Bowel cancer in the family: how many, how young?'
license: cc-by-nc-4.0
diagram:
  summary: 'Two questions decide who is referred.'
  topic: Brain and nerves
  anamnesis: Family history
  status: draft
  drafted: 2026-12-28
  conditions: [{ name: 'Colorectal neoplasms' }, { name: 'Genetic predisposition to disease' }]
  specialties: [General practice, Gastroenterology, Medical genetics]
  systems: [Digestive system]
  stages: [Screening, Prevention]
  patients: [Adults]
  boxes:
    three_: [bsg-hereditary-crc-2019/high]
    young: [bsg-hereditary-crc-2019/mod]
    two_: [bsg-hereditary-crc-2019/mod]
    clinic: [bsg-hereditary-crc-2019/ref, bsg-hereditary-crc-2019/lynch]
    hi: [bsg-hereditary-crc-2019/hcol]
    mo: [bsg-hereditary-crc-2019/col]
    start: none
    avg: none
columns:
  - kind: text
    id: tx
    title: Diagram
    items:
      - { id: body, body: true, title: 'Bowel cancer in the family: how many, how young?' }
  - { kind: evidence, id: ev, title: Recommendations }
  - kind: anatomy
    id: an
    title: Anatomy
    items:
      - { id: large-intestine, label: Large intestine, latin: 'intestinum crassum', select: ['HA:large-intestine'], view: front }
links:
  - { from: 'box:mo', to: large-intestine, type: shown-on-body }
---

```mermaid
flowchart TD
  start["Parents, brothers, sisters, children:<br/>who had bowel cancer?"] --> three_{"Three or more, in<br/>two generations?"}
  three_ -->|yes| hi["High risk: colonoscopy every<br/>5 years from 40 to 75"]
  three_ -->|no| young{"One of them<br/>under 50?"}
  young -->|yes| mo["Moderate risk: one<br/>colonoscopy at 55"]
  young -->|no| two_{"Two of them,<br/>any age?"}
  two_ -->|yes| mo
  two_ -->|no| avg["Usual screening<br/>for the age"]
  hi --> clinic["Refer: rule out Lynch<br/>syndrome first"]
  mo --> clinic
  click clinic "/diagrams/lynch-syndrome"
```

Point at a box to see the recommendation behind it.

For the United Kingdom; ages differ between countries. With blood in the stool, weight loss or a change of habit do not wait for the family history: general knowledge.
