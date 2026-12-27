---
title: 'Labour before 34 weeks'
license: za-ndoh
diagram:
  summary: 'Win 48 hours for the baby''s lungs.'
  topic: Pregnancy and newborn
  status: draft
  drafted: 2026-12-27
  conditions: [{ name: 'Preterm birth' }, { name: 'Premature rupture of membranes' }]
  specialties: [Obstetrics, Neonatology]
  systems: [Reproductive system]
  stages: [Treatment]
  patients: [Pregnant women]
  boxes:
    start: none
    inf: [za-obs/p3]
    del: [za-obs/p3]
    wat: [za-obs/p3]
    abx: [za-obs/p3]
    sto: [za-obs/p1, za-obs/p2]
    tr: [za-obs/p4]
columns:
  - kind: text
    id: tx
    title: Diagram
    items:
      - { id: body, body: true, title: 'Labour before 34 weeks' }
  - { kind: evidence, id: ev, title: Recommendations }
  - kind: anatomy
    id: an
    title: Anatomy
    items:
      - { id: uterus, label: Uterus, latin: 'uterus', select: ['TA98FEMALE:A09.1.03.001'], view: front }
links:
  - { from: 'box:start', to: uterus, type: shown-on-body }
---

```mermaid
flowchart TD
  start["Contractions or broken waters<br/>before 34 weeks"] --> inf{"Infection in<br/>the womb?"}
  inf -->|yes| del["Antibiotics; do not<br/>delay the birth"]
  inf -->|no| wat{"Waters broken?"}
  wat -->|yes| abx["Antibiotics for<br/>a week"]
  wat -->|no| sto["Betamethasone twice; nifedipine<br/>for up to 48 hours"]
  abx --> sto
  sto --> tr["Transfer before<br/>32 weeks"]
```

Point at a box to see the recommendation behind it.

Betamethasone helps the lungs of babies from 26 to 34 weeks. To prevent early birth see [preventing early birth](../preterm-birth-prevention/).
