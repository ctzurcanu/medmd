---
title: 'Supporting the first breastfeed'
license: cc-by-nc-sa-3.0-igo
diagram:
  summary: 'How to start feeding after birth, protect milk supply during separation and respond to feeding cues.'
  topic: 'Pregnancy and newborn'
  status: draft
  drafted: 2026-12-30
  conditions: [{ name: 'Breastfeeding' }]
  specialties: [Obstetrics, Paediatrics]
  systems: [Whole body]
  stages: [Treatment]
  patients: [Newborns, Women]
  boxes:
    start: [who-baby-friendly-2018/4]
    stable: [who-baby-friendly-2018/4, who-baby-friendly-2018/7-8]
    together: [who-baby-friendly-2018/4]
    separate: [who-baby-friendly-2018/4, who-baby-friendly-2018/5-6, who-baby-friendly-2018/7-8]
    feed: [who-baby-friendly-2018/5-6]
    support: none
    room: [who-baby-friendly-2018/7-8]
    home: [who-baby-friendly-2018/10]
columns:
  - kind: text
    id: tx
    title: Diagram
    items:
      - { id: body, body: true, title: 'Supporting the first breastfeed' }
  - { kind: evidence, id: ev, title: Recommendations }
links: []
---

```mermaid
flowchart TD
  start["After birth assess the mother<br/>and newborn together"] --> stable{"Safe to remain<br/>together now?"}
  stable -->|yes| together["Offer uninterrupted skin contact<br/>and help start breastfeeding<br/>within the first hour"]
  stable -->|no| separate["Prioritise urgent care<br/>Help express milk if separated"]
  together --> feed{"Feeding directly<br/>at the breast?"}
  separate --> feed
  feed -->|no| support(["Assess feeding alternatives"])
  feed -->|yes| room["Keep together day and night<br/>Help recognise feeding cues"]
  room --> home(["Arrange continuing support"])
  click support "/diagrams/newborn-alternative-feeding"
```

Help with positioning and feeding as soon as it is clinically safe. Specialist care can require temporary separation. Provide additional feeds only when medically indicated.
