---
title: 'Antibiotics in hospital'
license: ogl-3.0
diagram:
  summary: 'Start for a good reason, then decide again after two days.'
  topic: Infections
  status: draft
  drafted: 2026-12-27
  conditions: [{ name: 'Bacterial infection' }]
  specialties: [Infectious diseases, Internal medicine]
  systems: [Immune system]
  stages: [Treatment]
  patients: [Adults]
  boxes:
    start: [ukhsa-start-smart-2023/ev]
    ev: [ukhsa-start-smart-2023/ev]
    no: [ukhsa-start-smart-2023/ev]
    cul: [ukhsa-start-smart-2023/inv]
    rx: [ukhsa-start-smart-2023/pre, ukhsa-start-smart-2023/doc]
    rev: [ukhsa-start-smart-2023/rev]
    stop: [ukhsa-start-smart-2023/rev]
    nar: [ukhsa-start-smart-2023/rev]
    sw: [ukhsa-start-smart-2023/rev]
    ext: [ukhsa-start-smart-2023/rev]
columns:
  - kind: text
    id: tx
    title: Diagram
    items:
      - { id: body, body: true, title: 'Antibiotics in hospital' }
  - { kind: evidence, id: ev, title: Recommendations }
links: []
---

```mermaid
flowchart TD
  start["Possible infection<br/>in hospital"] --> ev{"Clear evidence?"}
  ev -->|no| no["No antibiotic;<br/>keep looking"]
  ev -->|yes| cul["Cultures first; no delay<br/>in severe sepsis"]
  cul --> rx["Local guideline drug; write reason<br/>and review date"]
  rx --> rev{"Review at<br/>48–72 hours"}
  rev -->|no infection| stop["Stop"]
  rev -->|result known| nar["Change, narrower<br/>if possible"]
  rev -->|improving| sw["Switch to tablets,<br/>or home service"]
  rev -->|still needed| ext["Continue with<br/>a stop date"]
```

Point at a box to see the recommendation behind it.

When a switch is safe is in [from drip to tablets](../antibiotics-drip-to-tablets/).
