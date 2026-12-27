---
title: 'Trouble swallowing after a stroke'
license: cc-by-4.0
diagram:
  summary: 'Nothing by mouth until tested.'
  topic: Brain and nerves
  status: draft
  drafted: 2026-12-27
  conditions: [{ name: 'Dysphagia' }, { name: 'Stroke' }]
  specialties: [Neurology, Rehabilitation]
  systems: [Nervous system, Digestive system]
  stages: [Diagnosis, Treatment]
  patients: [Adults]
  boxes:
    start: [dgn-dysphagia-2021/scr]
    test: [dgn-dysphagia-2021/wat]
    ok: [dgn-dysphagia-2021/wat]
    risk: [dgn-dysphagia-2021/neg]
    eat: none
    fees: [dgn-dysphagia-2021/inst, dgn-dysphagia-2021/bed]
    safe: [dgn-dysphagia-2021/inst]
    soft: none
    tube: [dgn-dysphagia-2021/tube]
columns:
  - kind: text
    id: tx
    title: Diagram
    items:
      - { id: body, body: true, title: 'Trouble swallowing after a stroke' }
  - { kind: evidence, id: ev, title: Recommendations }
  - kind: anatomy
    id: an
    title: Anatomy
    items:
      - { id: brain, label: Brain, latin: 'encephalon', select: ['ZA:collection:Brain'], view: side }
      - { id: gullet, label: Gullet, latin: 'oesophagus', select: ['ZA:Oesophagus'] }
links:
  - { from: 'box:start', to: brain, type: shown-on-body }
  - { from: 'box:ok', to: gullet, type: shown-on-body }
---

```mermaid
flowchart TD
  start["Acute stroke: nothing by<br/>mouth yet"] --> test["Water test as soon<br/>as possible"]
  test --> ok{"Coughing, wet voice<br/>or not able?"}
  ok -->|no| risk{"Severe weakness, slurred<br/>speech or crooked face?"}
  risk -->|no| eat["Eat, sitting up"]
  risk -->|yes| fees["Specialist examination, with a<br/>small camera at the bedside"]
  ok -->|yes| fees
  fees --> safe{"Any food<br/>safe?"}
  safe -->|yes| soft["Fitting textures and<br/>swallowing training"]
  safe -->|no| tube["Feeding tube; training<br/>goes on"]
```

Point at a box to see the recommendation behind it.

Sitting up, a clean mouth, and medicines in a form that can be swallowed all help (general knowledge). See [first hours of a stroke](../stroke-first-hours/).
