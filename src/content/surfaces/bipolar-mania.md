---
title: 'Bipolar disorder: acute mania'
license: us-public-domain
diagram:
  summary: 'Steps of treatment in a manic episode.'
  topic: Mental health and substance use
  status: draft
  drafted: 2026-12-27
  conditions: [{ name: 'Bipolar disorder' }]
  specialties: [Psychiatry]
  systems: [Nervous system]
  stages: [Treatment]
  patients: [Adults]
  boxes:
    start: none
    preg: [va-bipolar-2023/cb]
    av: [va-bipolar-2023/cb, va-bipolar-2023/li]
    one: [va-bipolar-2023/m1]
    r1: [va-bipolar-2023/m1]
    two: [va-bipolar-2023/m2, va-bipolar-2023/m3]
    comb: [va-bipolar-2023/mc]
    ect: [va-bipolar-2023/ect]
    prev: [va-bipolar-2023/pm]
columns:
  - kind: text
    id: tx
    title: Diagram
    items:
      - { id: body, body: true, title: 'Bipolar disorder: acute mania' }
  - { kind: evidence, id: ev, title: Recommendations }
  - kind: anatomy
    id: an
    title: Anatomy
    items:
      - { id: brain, label: Brain, latin: 'encephalon', select: ['ZA:collection:Brain'], view: side }
links:
  - { from: 'box:start', to: brain, type: shown-on-body }
---

```mermaid
flowchart TD
  start["Acute mania"] --> preg{"Could become<br/>pregnant?"}
  preg -->|yes| av["No valproate, carbamazepine<br/>or topiramate"]
  preg -->|no| one["Lithium or<br/>quetiapine"]
  av --> one
  one --> r1{"Enough?"}
  one -.->|not suitable| two["Olanzapine, paliperidone or<br/>risperidone, then others"]
  r1 -->|no| comb["Lithium or valproate with<br/>an antipsychotic"]
  r1 -->|yes| prev["Prevent the next: lithium<br/>or quetiapine"]
  comb -->|still not| ect["Consider electro-<br/>convulsive therapy"]
  two --> prev
```

Point at a box to see the recommendation behind it.

Valproate in the combination is not for people who could become pregnant.
