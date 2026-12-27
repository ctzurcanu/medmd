---
title: 'Stomach trouble without a visible cause'
license: cc-by-4.0
diagram:
  summary: 'Functional dyspepsia, step by step.'
  topic: Digestive system
  status: draft
  drafted: 2026-12-27
  conditions: [{ name: 'Functional dyspepsia' }]
  specialties: [Gastroenterology, General practice]
  systems: [Digestive system]
  stages: [Treatment]
  patients: [Adults]
  boxes:
    start: none
    al: [jsge-fd-2021/endo]
    en: [jsge-fd-2021/endo]
    hp: [jsge-fd-2021/hp]
    er: [jsge-fd-2021/hp]
    one: [jsge-fd-2021/one]
    ok: none
    two: [jsge-fd-2021/two]
    go: none
columns:
  - kind: text
    id: tx
    title: Diagram
    items:
      - { id: body, body: true, title: 'Stomach trouble without a visible cause' }
  - { kind: evidence, id: ev, title: Recommendations }
  - kind: anatomy
    id: an
    title: Anatomy
    items:
      - { id: stomach, label: Stomach, latin: 'gaster', select: ['ZA:Stomach'] }
links:
  - { from: 'box:start', to: stomach, type: shown-on-body }
---

```mermaid
flowchart TD
  start["Full early, burning or pain<br/>for months"] --> al{"Warning signs, or<br/>organic disease likely?"}
  al -->|yes| en["Endoscopy"]
  al -->|no| hp{"Helicobacter<br/>test positive?"}
  en -->|nothing found| hp
  hp -->|yes| er["Eradicate it"]
  hp -->|no| one["Acid blocker, or help<br/>for emptying"]
  er -->|still symptoms| one
  one --> ok{"Better?"}
  ok -->|no| two["Medicine for anxiety or<br/>depression; other prokinetic"]
  ok -->|yes| go["Lowest dose, or stop"]
```

Point at a box to see the recommendation behind it.

Acotiamide and rikkunshito, first choices in Japan, are not sold in many countries. See [dyspepsia](../dyspepsia/).
