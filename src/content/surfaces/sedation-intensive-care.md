---
title: 'Sedation in intensive care'
license: za-ndoh
diagram:
  summary: 'Pain first, delirium second, sedation last.'
  topic: Emergencies and surgery
  status: draft
  drafted: 2026-12-27
  conditions: [{ name: 'Sedation' }]
  specialties: [Intensive care, Anaesthesia]
  systems: [Nervous system]
  stages: [Treatment]
  patients: [Adults]
  boxes:
    start: [za-icu/s2]
    pain: [za-icu/s2]
    an: [za-icu/s2]
    del: [za-icu/s4]
    nod: [za-icu/s4]
    why: [za-icu/s1]
    no: [za-icu/s1]
    li: [za-icu/s3]
columns:
  - kind: text
    id: tx
    title: Diagram
    items:
      - { id: body, body: true, title: 'Sedation in intensive care' }
  - { kind: evidence, id: ev, title: Recommendations }
  - kind: anatomy
    id: an
    title: Anatomy
    items:
      - { id: brain, label: Brain, latin: 'encephalon', select: ['ZA:collection:Brain'], view: side }
links:
  - { from: 'box:del', to: brain, type: shown-on-body }
---

```mermaid
flowchart TD
  start["Restless in<br/>intensive care"] --> pain{"Pain?"}
  pain -->|yes| an["Pain relief first"]
  pain -->|no| del{"Delirium test<br/>positive?"}
  an --> del
  del -->|yes| nod["Orientation, sleep, movement;<br/>find the cause"]
  del -->|no| why{"Severe lung failure, seizures,<br/>pressure in the head, asthma?"}
  nod --> why
  why -->|no| no["No sedation"]
  why -->|yes| li["Light sedation,<br/>best with propofol"]
```

Point at a box to see the recommendation behind it.

Benzodiazepines bring more delirium. See [delirium after surgery](../postoperative-delirium/).
