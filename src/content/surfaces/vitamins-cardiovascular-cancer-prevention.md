---
title: 'Supplements to prevent cardiovascular disease or cancer'
license: uspstf
diagram:
  summary: 'Separate beta carotene and vitamin E from other supplements and from treatment of a known deficiency.'
  topic: 'Heart and circulation'
  status: draft
  drafted: 2026-12-30
  conditions: [{ name: 'Cardiovascular disease' }, { name: 'Cancer prevention' }]
  specialties: [General practice, Nutrition]
  systems: [Cardiovascular system]
  stages: [Prevention]
  patients: [Adults]
  boxes:
    start: [uspstf-cvd-vitamins-2022/scope]
    check: [uspstf-cvd-vitamins-2022/scope]
    separate: [uspstf-cvd-vitamins-2022/scope]
    product: [uspstf-cvd-vitamins-2022/avoid, uspstf-cvd-vitamins-2022/multi, uspstf-cvd-vitamins-2022/other]
    no: [uspstf-cvd-vitamins-2022/avoid]
    harm: [uspstf-cvd-vitamins-2022/risk]
    gap: [uspstf-cvd-vitamins-2022/multi]
    singles: [uspstf-cvd-vitamins-2022/other]
columns:
  - kind: text
    id: tx
    title: Diagram
    items:
      - { id: body, body: true, title: 'Supplements to prevent cardiovascular disease or cancer' }
  - { kind: evidence, id: ev, title: Recommendations }
links: []
---

```mermaid
flowchart TD
  start["Community-dwelling adult considering<br/>cancer or cardiovascular prevention"] --> check{"Possible pregnancy, chronic illness,<br/>hospital care or known deficiency?"}
  check -->|Yes| separate(["Use guidance specific to<br/>that setting or need"])
  check -->|No| product{"Supplement considered?"}
  product -->|Beta carotene or vitamin E| no["Do not use for these<br/>prevention goals"]
  no --> harm(["Beta carotene raises lung cancer risk<br/>with smoking or asbestos exposure"])
  product -->|Multivitamin| gap(["Insufficient evidence<br/>for or against use"])
  product -->|Other nutrients| singles["Single or paired nutrients"]
  singles --> gap
```

These findings address supplements taken to prevent cardiovascular disease or cancer. They do not address nutritional treatment or folic acid for neural tube defect prevention.
