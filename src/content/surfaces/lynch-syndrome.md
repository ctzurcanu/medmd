---
title: 'Lynch syndrome: watching the bowel'
license: cc-by-4.0
diagram:
  summary: 'When to start and how often.'
  topic: Cancer
  status: draft
  drafted: 2026-12-27
  conditions: [{ name: 'Lynch syndrome' }]
  specialties: [Gastroenterology, Medical genetics]
  systems: [Digestive system]
  stages: [Screening, Prevention]
  patients: [Adults]
  boxes:
    start: none
    gene: [lynch-2020/age]
    a25: [lynch-2020/age]
    a35: [lynch-2020/age]
    scope: [lynch-2020/col]
    can: [lynch-2020/ext]
    ext: [lynch-2020/ext]
    asp: [lynch-2020/asp, lynch-2020/no]
columns:
  - kind: text
    id: tx
    title: Diagram
    items:
      - { id: body, body: true, title: 'Lynch syndrome: watching the bowel' }
  - { kind: evidence, id: ev, title: Recommendations }
  - kind: anatomy
    id: an
    title: Anatomy
    items:
      - { id: large-intestine, label: Large intestine, latin: 'intestinum crassum', select: ['HA:large-intestine'], view: front }
links:
  - { from: 'box:start', to: large-intestine, type: shown-on-body }
---

```mermaid
flowchart TD
  start["Lynch syndrome<br/>gene found"] --> gene{"Which gene?"}
  gene -->|MLH1 or MSH2| a25["Colonoscopy<br/>from age 25"]
  gene -->|MSH6 or PMS2| a35["Colonoscopy<br/>from age 35"]
  a25 --> scope["Every 2–3 years"]
  a35 --> scope
  scope --> can{"Cancer found?"}
  can -->|yes| ext["MLH1, MSH2: consider<br/>a larger operation"]
  can -->|no| asp["Go on; discuss<br/>daily aspirin"]
```

Point at a box to see the recommendation behind it.

For PMS2 the guideline gives a later start; its interval was not in the part that was read. Cancer of the womb and ovaries needs its own plan.
