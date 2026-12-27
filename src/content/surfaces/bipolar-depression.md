---
title: 'Bipolar disorder: depression'
license: us-public-domain
diagram:
  summary: 'Different from depression alone.'
  topic: Mental health and substance use
  status: draft
  drafted: 2026-12-27
  conditions: [{ name: 'Bipolar disorder' }, { name: 'Depression' }]
  specialties: [Psychiatry]
  systems: [Nervous system]
  stages: [Treatment]
  patients: [Adults]
  boxes:
    start: [va-bipolar-2023/ad]
    one: [va-bipolar-2023/d1]
    r: [va-bipolar-2023/d1]
    two: [va-bipolar-2023/d2, va-bipolar-2023/d3]
    prev: [va-bipolar-2023/pd, va-bipolar-2023/psy]
columns:
  - kind: text
    id: tx
    title: Diagram
    items:
      - { id: body, body: true, title: 'Bipolar disorder: depression' }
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
  start["Depression in<br/>bipolar disorder"] --> one["Quetiapine"]
  one --> r{"Suitable and<br/>enough?"}
  r -->|no| two["Cariprazine, lumateperone, lurasidone<br/>or olanzapine; or add lamotrigine"]
  r -->|yes| prev["Prevent the next: lamotrigine,<br/>with psychotherapy"]
  two --> prev
```

Point at a box to see the recommendation behind it.

Lamotrigine is added to lithium or quetiapine. For antidepressants the evidence was not enough to advise for or against.
