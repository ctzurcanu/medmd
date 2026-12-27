---
title: 'Sudden diarrhoea in adults'
license: za-ndoh
diagram:
  summary: 'Fluids first, antibiotics only for some.'
  topic: Digestive system
  status: draft
  drafted: 2026-12-27
  conditions: [{ name: 'Acute diarrhoea' }, { name: 'Cholera' }]
  specialties: [General practice, Emergency medicine, Infectious diseases]
  systems: [Digestive system]
  stages: [Treatment]
  patients: [Adults]
  boxes:
    start: [za-gut/d1]
    chol: [za-gut/d6]
    cip: [za-gut/d6]
    bl: [za-gut/d2]
    lop: [za-gut/d4]
    cul: [za-gut/d2]
    sev: [za-gut/d3]
    iv: [za-gut/d3]
    po: [za-gut/d3]
    ref: [za-gut/d5]
columns:
  - kind: text
    id: tx
    title: Diagram
    items:
      - { id: body, body: true, title: 'Sudden diarrhoea in adults' }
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
  start["Sudden diarrhoea: drinking solution,<br/>or a drip when very dry"] --> chol{"Cholera likely?"}
  chol -->|yes| cip["Fast fluids and one<br/>dose of ciprofloxacin"]
  chol -->|no| bl{"Blood or mucus?"}
  bl -->|no| lop["Loperamide if<br/>needed"]
  bl -->|yes| cul["Stool culture,<br/>no loperamide"]
  cul --> sev{"Severe or other<br/>serious illness?"}
  sev -->|yes| iv["Ceftriaxone by vein,<br/>then tablets"]
  sev -->|no| po["Ciprofloxacin<br/>3 days"]
  iv --> ref["Refer if it lasts<br/>over 2 weeks"]
  po --> ref
```

Point at a box to see the recommendation behind it.

Resistance differs by place: follow the culture. Not for [C. difficile](../c-difficile/) after antibiotics. For children see [diarrhoea in children](../diarrhoea-children/).
