---
title: 'Pulmonary fibrosis'
license: cc-by-4.0
diagram:
  summary: 'Dry cough, crackles, less breath.'
  topic: Lungs and breathing
  status: draft
  drafted: 2026-12-27
  conditions: [{ name: 'Idiopathic pulmonary fibrosis' }]
  specialties: [Pulmonology]
  systems: [Respiratory system]
  stages: [Treatment]
  patients: [Adults, Older people]
  boxes:
    start: none
    ct: [tsanz-ipf-2024/mdm]
    cause: none
    rem: [tsanz-ipf-2024/prog]
    anti: [tsanz-ipf-2024/anti]
    pick: [tsanz-ipf-2024/bleed, tsanz-ipf-2024/sun]
    nin: [tsanz-ipf-2024/bleed, tsanz-ipf-2024/meal]
    pir: [tsanz-ipf-2024/sun, tsanz-ipf-2024/meal]
    all: [tsanz-ipf-2024/rehab, tsanz-ipf-2024/vac, tsanz-ipf-2024/tx]
    late: [tsanz-ipf-2024/pall]
columns:
  - kind: text
    id: tx
    title: Diagram
    items:
      - { id: body, body: true, title: 'Pulmonary fibrosis' }
  - { kind: evidence, id: ev, title: Recommendations }
  - kind: anatomy
    id: an
    title: Anatomy
    items:
      - { id: lungs, label: Lungs, latin: 'pulmones', select: ['TA98PULMONARY:male:whole'], view: front }
links:
  - { from: 'box:start', to: lungs, type: shown-on-body }
---

```mermaid
flowchart TD
  start["Over 60, dry cough, breathless, fine<br/>crackles at the back"] --> ct["Chest CT and lung test;<br/>meeting of specialists"]
  ct --> cause{"Cause found: medicine, birds,<br/>mould, rheumatic disease?"}
  cause -->|yes| rem["Remove or treat it; if it still<br/>gets worse, nintedanib"]
  cause -->|no| anti["Medicine that slows scarring:<br/>offer it early"]
  anti --> pick{"Which<br/>suits?"}
  pick -->|not much sun protection| nin["Nintedanib: diarrhoea,<br/>bleeding, liver tests"]
  pick -->|risk of bleeding| pir["Pirfenidone: sunscreen,<br/>nausea, liver tests"]
  nin --> all["Rehabilitation, vaccines, stop smoking;<br/>ask early about transplant"]
  pir --> all
  all --> late["Oxygen and care for breathlessness;<br/>talk about wishes"]
```

Point at a box to see the recommendation behind it.

First signs, causes and oxygen are general knowledge.
