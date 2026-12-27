---
title: 'Familial high cholesterol'
license: cc-by-nc-4.0
diagram:
  summary: 'When to suspect it, relatives, and stepwise treatment.'
  topic: Heart and circulation
  status: draft
  drafted: 2026-12-27
  conditions: [{ name: 'Familial hypercholesterolaemia' }]
  specialties: [General practice, Cardiology]
  systems: [Cardiovascular system]
  stages: [Diagnosis, Treatment]
  patients: [Adults, Children]
  boxes:
    start: [ksola-fh-2022/dx]
    dx: [ksola-fh-2022/dx]
    fam: [ksola-fh-2022/casc]
    stat: [ksola-fh-2022/stat, ksola-fh-2022/preg]
    t1: [ksola-fh-2022/tgt]
    eze: [ksola-fh-2022/eze]
    t2: [ksola-fh-2022/tgt]
    pc: [ksola-fh-2022/pcsk]
    keep: [ksola-fh-2022/tgt]
columns:
  - kind: text
    id: tx
    title: Diagram
    items:
      - { id: body, body: true, title: 'Familial high cholesterol' }
  - { kind: evidence, id: ev, title: Recommendations }
  - kind: anatomy
    id: an
    title: Anatomy
    items:
      - { id: heart, label: Heart, latin: 'cor', select: ['TA98HEART:male:whole'] }
links:
  - { from: 'box:start', to: heart, type: shown-on-body }
---

```mermaid
flowchart TD
  start["LDL 190 mg/dl or more; in children 160<br/>with a family history"] --> dx["Clinical criteria<br/>or gene test"]
  dx --> fam["Test the relatives"]
  dx --> stat["Highest tolerated statin<br/>and healthy living"]
  stat --> t1{"50% lower and<br/>below 70 mg/dl?"}
  t1 -->|yes| keep["Continue"]
  t1 -->|no| eze["Add ezetimibe"]
  eze --> t2{"Target<br/>reached?"}
  t2 -->|yes| keep
  t2 -->|no| pc["PCSK9 inhibitor at<br/>very high risk"]
```

Point at a box to see the recommendation behind it.

With cardiovascular disease or major risk factors the ideal is below 55 mg/dl. Ordinary risk calculators underestimate the risk. Medicines are stopped 1 to 3 months before a pregnancy.
