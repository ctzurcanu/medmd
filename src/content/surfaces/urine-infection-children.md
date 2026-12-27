---
title: 'Urine infection in children'
license: cc-by-4.0
diagram:
  summary: 'Clean sample, right route, few scans.'
  topic: Children and adolescents
  status: draft
  drafted: 2026-12-27
  conditions: [{ name: 'Urinary tract infection' }]
  specialties: [Paediatrics, General practice]
  systems: [Urinary system]
  stages: [Diagnosis, Treatment]
  patients: [Children, Newborns]
  boxes:
    start: [swiss-uti-2020/think]
    age: [swiss-uti-2020/dip]
    cul: [swiss-uti-2020/col]
    dip: [swiss-uti-2020/dip]
    no: [swiss-uti-2020/col]
    yng: [swiss-uti-2020/yng]
    iv: [swiss-uti-2020/yng]
    po: [swiss-uti-2020/oral]
    chk: [swiss-uti-2020/d3]
    us: [swiss-uti-2020/inv, swiss-uti-2020/pro]
columns:
  - kind: text
    id: tx
    title: Diagram
    items:
      - { id: body, body: true, title: 'Urine infection in children' }
  - { kind: evidence, id: ev, title: Recommendations }
  - kind: anatomy
    id: an
    title: Anatomy
    items:
      - { id: kidneys, label: Kidneys, latin: 'renes', select: ['ZA:Kidney.l', 'ZA:Kidney.r'], view: back }
      - { id: bladder, label: Bladder, latin: 'vesica urinaria', select: ['ZA:Urinary bladder'], view: front, around: [skeletal, urinary] }
links:
  - { from: 'box:start', to: kidneys, type: shown-on-body }
  - { from: 'box:cul', to: bladder, type: shown-on-body }
---

```mermaid
flowchart TD
  start["Fever without a cause,<br/>or pain passing urine"] --> age{"Over 90 days old?"}
  age -->|no| cul["Culture from catheter<br/>or clean catch"]
  age -->|yes| dip{"Stick or microscopy<br/>positive?"}
  dip -->|no| no["Unlikely"]
  dip -->|yes| cul
  cul --> yng{"Under 60 days,<br/>or ill?"}
  yng -->|yes| iv["Antibiotics by vein"]
  yng -->|no| po["Antibiotics by mouth"]
  iv --> chk["Check on days 3–5"]
  po --> chk
  chk --> us["Ultrasound; more scans only<br/>if abnormal"]
```

Point at a box to see the recommendation behind it.

A urine bag can only rule an infection out, because it is easily contaminated.
