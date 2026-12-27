---
title: 'Loiasis: the African eye worm'
license: cc-by-4.0
diagram:
  summary: 'Count first: the wrong tablet can be dangerous.'
  topic: Infections
  status: draft
  drafted: 2026-12-27
  conditions: [{ name: 'Loiasis' }]
  specialties: [Infectious diseases]
  systems: [Blood, Sense organs]
  stages: [Treatment]
  patients: [Adults]
  boxes:
    start: none
    count: [dtg-loa-2025/count]
    oncho: [dtg-loa-2025/oncho]
    spec: [dtg-loa-2025/oncho]
    num: [dtg-loa-2025/dec, dtg-loa-2025/iver, dtg-loa-2025/high]
    low: [dtg-loa-2025/dec, dtg-loa-2025/hosp]
    mid: [dtg-loa-2025/iver, dtg-loa-2025/hosp]
    high: [dtg-loa-2025/high]
    again: [dtg-loa-2025/count]
    fu: [dtg-loa-2025/fu]
columns:
  - kind: text
    id: tx
    title: Diagram
    items:
      - { id: body, body: true, title: 'Loiasis: the African eye worm' }
  - { kind: evidence, id: ev, title: Recommendations }
  - kind: anatomy
    id: an
    title: Anatomy
    items:
      - { id: eyes, label: Eyes, latin: 'bulbi oculi', select: ['LOCAL:bilateral-eyes'], view: front }
links:
  - { from: 'box:start', to: eyes, type: shown-on-body }
---

```mermaid
flowchart TD
  start["After a stay in Central or West Africa:<br/>worm in the eye, passing swellings"] --> count["Blood at midday, on two days:<br/>count the larvae"]
  count --> oncho{"Onchocerciasis<br/>too?"}
  oncho -->|yes| spec["Specialist;<br/>no DEC"]
  oncho -->|no| num{"Larvae<br/>per mL?"}
  num -->|under 2 000| low["DEC, slowly up,<br/>for 21 days"]
  num -->|2 000 to 8 000| mid["Ivermectin first"]
  num -->|over 8 000| high["Albendazole or apheresis;<br/>no ivermectin yet"]
  mid --> again["Count again,<br/>then DEC"]
  high --> again
  low --> fu["Look again for<br/>at least a year"]
  again --> fu
```

Point at a box to see the recommendation behind it.

A worm that crosses the eye can be taken out by an eye doctor; that does not cure the infection (general knowledge).
