---
title: 'Growth hormone deficiency'
license: cc-by-nc-4.0
diagram:
  summary: 'Tests and treatment, in children and adults.'
  topic: Hormones
  status: draft
  drafted: 2026-12-27
  conditions: [{ name: 'Growth hormone deficiency' }]
  specialties: [Endocrinology, Paediatrics]
  systems: [Endocrine system]
  stages: [Diagnosis, Treatment]
  patients: [Adults, Children]
  boxes:
    start: none
    three: [kes-gh-2019/three]
    test: [kes-gh-2019/itt, kes-gh-2019/child]
    low: [kes-gh-2019/itt]
    no1: none
    who: none
    kid: [kes-gh-2019/close, kes-gh-2019/low]
    re: [kes-gh-2019/re]
    ad: [kes-gh-2019/low]
columns:
  - kind: text
    id: tx
    title: Diagram
    items:
      - { id: body, body: true, title: 'Growth hormone deficiency' }
  - { kind: evidence, id: ev, title: Recommendations }
links: []
---

```mermaid
flowchart TD
  start["Slow growth, or a disease of<br/>the pituitary; IGF-1"] --> three{"3 other hormones missing<br/>and low IGF-1?"}
  three -->|no| test["Two stimulation<br/>tests"]
  test --> low{"Too little<br/>hormone?"}
  low -->|no| no1["Other causes of<br/>slow growth"]
  three -->|yes| who{"Child<br/>or adult?"}
  low -->|yes| who
  who -->|child| kid["Injections until the<br/>growth plates close"]
  kid --> re["Test again, unless the<br/>cause is lasting"]
  who -->|adult| ad["Low dose; IGF-1 every 1–2<br/>months, then twice a year"]
```

Point at a box to see the recommendation behind it.

In adults the insulin test alone can be enough. No growth hormone while a cancer is active (general knowledge).
