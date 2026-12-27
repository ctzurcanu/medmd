---
title: 'Chronic pancreatitis'
license: cc-by-4.0
diagram:
  summary: 'Pain, digestion and lifestyle.'
  topic: Digestive system
  status: draft
  drafted: 2026-12-27
  conditions: [{ name: 'Chronic pancreatitis' }]
  specialties: [Gastroenterology]
  systems: [Digestive system]
  stages: [Treatment]
  patients: [Adults]
  boxes:
    start: [jsge-cp-2021/stop]
    pain: [jsge-cp-2021/pain]
    an: [jsge-cp-2021/pain]
    st: [jsge-cp-2021/stone]
    es: [jsge-cp-2021/stone]
    fat: [jsge-cp-2021/enz]
    enz: [jsge-cp-2021/enz]
    fu: none
columns:
  - kind: text
    id: tx
    title: Diagram
    items:
      - { id: body, body: true, title: 'Chronic pancreatitis' }
  - { kind: evidence, id: ev, title: Recommendations }
  - kind: anatomy
    id: an
    title: Anatomy
    items:
      - { id: pancreas, label: Pancreas, latin: 'pancreas', select: ['ZA:Pancreas'], view: front }
links:
  - { from: 'box:start', to: pancreas, type: shown-on-body }
---

```mermaid
flowchart TD
  start["Chronic pancreatitis:<br/>no alcohol, no smoking"] --> pain{"Pain?"}
  pain -->|yes| an["Anti-inflammatory drug,<br/>then weak opioid"]
  an --> st{"Stones block<br/>the duct?"}
  st -->|yes| es["Shock waves, endoscopy<br/>or surgery"]
  pain -->|no| fat{"Fatty stools or<br/>weight loss?"}
  st -->|no| fat
  es --> fat
  fat -->|yes| enz["Enzymes with<br/>every meal"]
  fat -->|no| fu["Check for diabetes"]
```

Point at a box to see the recommendation behind it.

See [enzymes for a weak pancreas](../pancreatic-enzymes/).
