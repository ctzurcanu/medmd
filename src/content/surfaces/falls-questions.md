---
title: 'Falls: three questions every year'
license: cdc-public-domain
diagram:
  summary: 'Unsteady, worried, or fallen?'
  topic: "Bones, joints and pain"
  anamnesis: Older people
  status: draft
  drafted: 2026-12-28
  conditions: [{ name: 'Accidental falls' }]
  specialties: [Geriatrics, General practice]
  systems: [Musculoskeletal system, Nervous system]
  stages: [Screening]
  patients: [Older people]
  boxes:
    start: [cdc-steadi-2019/three, cdc-steadi-2019/stay]
    no: [cdc-steadi-2019/three]
    how: [cdc-steadi-2019/more]
    faint: none
    syn: none
    test: [cdc-steadi-2019/test]
    med: [cdc-steadi-2019/risk]
    home: [cdc-steadi-2019/risk]
    act: [cdc-steadi-2019/act]
    fu: [cdc-steadi-2019/fu]
columns:
  - kind: text
    id: tx
    title: Diagram
    items:
      - { id: body, body: true, title: 'Falls: three questions every year' }
  - { kind: evidence, id: ev, title: Recommendations }
links: []
---

```mermaid
flowchart TD
  start{"65 or older: unsteady, afraid of falling,<br/>or fell in the past year?"} -->|three times no| no["Keep active; ask<br/>again next year"]
  start -->|any yes| how["How often, where, doing what,<br/>hurt, how did you get up?"]
  how --> faint{"Blacked<br/>out?"}
  faint -->|yes| syn["Look for the cause<br/>of the faint"]
  faint -->|no| test["Stand up from a chair, walk 3 m<br/>and back, balance"]
  syn --> test
  test --> med["Sleeping pills, blood pressure<br/>tablets, alcohol?"]
  med --> home["Dizzy on standing, eyes, feet, shoes,<br/>carpets, light?"]
  home --> act["Change each<br/>risk found"]
  act --> fu["See again in<br/>30–90 days"]
  click syn "/diagrams/fainting-history"
```

Point at a box to see the recommendation behind it.

Blacking out, how the person got up, and the medicines by name are general knowledge.
