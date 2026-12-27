---
title: 'Autoimmune encephalitis'
license: cc-by-nc-4.0
diagram:
  summary: 'Exclude infection, then calm the immune system.'
  topic: Brain and nerves
  status: draft
  drafted: 2026-12-27
  conditions: [{ name: 'Autoimmune encephalitis' }]
  specialties: [Neurology]
  systems: [Nervous system, Immune system]
  stages: [Diagnosis, Treatment]
  patients: [Adults]
  boxes:
    start: [aeacn-2021/mri]
    t: [aeacn-2021/inf]
    inf: [aeacn-2021/inf]
    vir: [aeacn-2021/inf]
    ste: [aeacn-2021/one, aeacn-2021/ivig]
    tum: [aeacn-2021/tum]
    rem: [aeacn-2021/tum]
    ok: [aeacn-2021/two]
    two: [aeacn-2021/two]
    fu: none
columns:
  - kind: text
    id: tx
    title: Diagram
    items:
      - { id: body, body: true, title: 'Autoimmune encephalitis' }
  - { kind: evidence, id: ev, title: Recommendations }
  - kind: anatomy
    id: an
    title: Anatomy
    items:
      - { id: brain, label: Brain, latin: 'encephalon', select: ['ZA:collection:Brain'], view: side }
      - { id: ovaries, label: Ovaries, latin: 'ovaria', select: ['TA98FEMALE:A09.1.01.001'], view: front }
links:
  - { from: 'box:start', to: brain, type: shown-on-body }
  - { from: 'box:tum', to: ovaries, type: shown-on-body }
---

```mermaid
flowchart TD
  start["Memory loss, seizures or strange behaviour<br/>over days: MRI, spinal fluid"] --> t["Aciclovir and antibiotics<br/>meanwhile"]
  t --> inf{"Infection<br/>found?"}
  inf -->|yes| vir["Treat the infection"]
  inf -->|no| ste["High-dose corticosteroid, perhaps<br/>with immunoglobulin or plasma exchange"]
  ste --> tum{"Hidden tumour<br/>on scans?"}
  tum -->|yes| rem["Remove it"]
  tum -->|no| ok{"Better in<br/>2–4 weeks?"}
  rem --> ok
  ok -->|no| two["Rituximab or<br/>cyclophosphamide"]
  ok -->|yes| fu["Reduce slowly;<br/>watch for relapse"]
```

Point at a box to see the recommendation behind it.

Do not wait for the antibody result to begin treatment; that is general knowledge. For infections see [viral encephalitis](../viral-encephalitis/).
