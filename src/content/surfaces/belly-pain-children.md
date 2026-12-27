---
title: 'Belly pain that returns in children'
license: cc-by-nc-4.0
diagram:
  summary: 'Irritable bowel and functional pain.'
  topic: Children and adolescents
  status: draft
  drafted: 2026-12-27
  conditions: [{ name: 'Irritable bowel syndrome' }, { name: 'Functional abdominal pain' }]
  specialties: [Gastroenterology, Paediatrics]
  systems: [Digestive system]
  stages: [Treatment]
  patients: [Children, Adolescents]
  boxes:
    start: none
    red: none
    look: none
    exp: none
    ibs: [espghan-ibs-2025/fib, espghan-ibs-2025/lgg]
    fibre: [espghan-ibs-2025/fib, espghan-ibs-2025/lgg]
    mint: [espghan-ibs-2025/mint]
    ok: none
    mind: [espghan-ibs-2025/hyp, espghan-ibs-2025/cbt]
    last: [espghan-ibs-2025/nerve, espghan-ibs-2025/med, espghan-ibs-2025/not]
columns:
  - kind: text
    id: tx
    title: Diagram
    items:
      - { id: body, body: true, title: 'Belly pain that returns in children' }
  - { kind: evidence, id: ev, title: Recommendations }
links: []
---

```mermaid
flowchart TD
  start["Belly pain over<br/>months"] --> red{"Weight loss, blood, fever, pain at<br/>night, slow growth?"}
  red -->|yes| look["Look for<br/>a disease"]
  red -->|no| exp["Explain: the pain is real,<br/>the gut is sensitive"]
  exp --> ibs{"With changed<br/>stool?"}
  ibs -->|yes| fibre["Soluble fibre or<br/>probiotic"]
  ibs -->|no| mint["Peppermint<br/>capsules"]
  fibre --> ok{"Better?"}
  mint --> ok
  ok -->|no| mind["Hypnotherapy or cognitive<br/>behavioural therapy"]
  mind -->|not enough| last["Ear nerve stimulation, or a<br/>medicine from a specialist"]
```

Point at a box to see the recommendation behind it.

Hypnotherapy and cognitive behavioural therapy have the strongest support, so they can also come first. The warning signs are general knowledge.
