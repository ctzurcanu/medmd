---
title: 'Nerve pain'
license: za-ndoh
diagram:
  summary: 'First the cause, then the medicine.'
  topic: Bones, joints and pain
  status: draft
  drafted: 2026-12-27
  conditions: [{ name: 'Neuropathic pain' }]
  specialties: [General practice, Neurology]
  systems: [Nervous system]
  stages: [Treatment]
  patients: [Adults]
  boxes:
    start: [za-pain/n1]
    fast: [za-pain/n2]
    adm: [za-pain/n2]
    kind: [za-pain/n3, za-pain/n4, za-pain/n6]
    tri: [za-pain/n4]
    inh: [za-pain/n6]
    ami: [za-pain/n3, za-pain/n5]
    bet: [za-pain/n5, za-pain/n7]
    go: [za-pain/n3]
    ref: [za-pain/n7]
columns:
  - kind: text
    id: tx
    title: Diagram
    items:
      - { id: body, body: true, title: 'Nerve pain' }
  - { kind: evidence, id: ev, title: Recommendations }
links: []
---

```mermaid
flowchart TD
  start["Burning or shooting pain:<br/>treat the cause"] --> fast{"Weakness spreading<br/>quickly?"}
  fast -->|yes| adm["Admit, measure<br/>breathing"]
  fast -->|no| kind{"Kind?"}
  kind -->|one side of the face| tri["Carbamazepine"]
  kind -->|taking isoniazid| inh["Pyridoxine"]
  kind -->|other| ami["Amitriptyline at night,<br/>slowly more"]
  ami --> bet{"Better after<br/>2–6 weeks?"}
  tri --> bet
  bet -->|yes| go["Go on"]
  bet -->|no| ref["Pain specialist"]
```

Point at a box to see the recommendation behind it.

After shingles, carbamazepine can be added when amitriptyline does not help. Causes include diabetes, alcohol, HIV and lack of B vitamins. See [Guillain-Barré syndrome](../guillain-barre-syndrome/).
