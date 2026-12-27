---
title: 'Polycystic ovary syndrome: diagnosis'
license: cc-by-nc-4.0
diagram:
  summary: 'Two of three features make the diagnosis in adults, and fewer tests are needed than is often thought.'
  topic: Hormones
  status: draft
  drafted: 2026-12-27
  conditions: [{ name: 'Polycystic ovary syndrome' }]
  specialties: [Gynaecology, Endocrinology, General practice]
  systems: [Reproductive system, Endocrine system]
  stages: [Diagnosis]
  patients: [Women, Adolescents]
  boxes:
    start: [pcos-2023/1.1.1, pcos-2023/1.3.5]
    both: [pcos-2023/1.5.2]
    yes: [pcos-2023/1.5.2]
    testo: [pcos-2023/1.2.1]
    teen: [pcos-2023/1.4.6, pcos-2023/1.5.4]
    risk: [pcos-2023/1.1.4]
    scan: [pcos-2023/1.4.4, pcos-2023/1.5.5]
    pos: [pcos-2023/1.4.4]
    excl: [pcos-2023/1.2.9]
    after: [pcos-2023/1.8.3, pcos-2023/1.9.2]
columns:
  - kind: text
    id: tx
    title: Diagram
    items:
      - { id: body, body: true, title: 'Polycystic ovary syndrome: diagnosis' }
  - { kind: evidence, id: ev, title: Recommendations }
  - kind: anatomy
    id: an
    title: Anatomy
    items:
      - { id: ovaries, label: Ovaries, latin: 'ovaria', select: ['TA98FEMALE:A09.1.01.001'], view: front }
      - { id: uterus, label: Uterus, latin: 'uterus', select: ['TA98FEMALE:A09.1.03.001'], view: front }
links:
  - { from: 'box:scan', to: ovaries, type: shown-on-body }
  - { from: 'box:start', to: uterus, type: shown-on-body }
---

```mermaid
flowchart TD
  start["Irregular cycles<br/>or excess hair"] --> both{"Irregular cycles and<br/>clinical signs of androgens?"}
  both -->|both| excl["Other causes excluded,<br/>for example tumours"]
  both -->|irregular cycles only| testo["Test total and<br/>free testosterone"]
  testo -->|raised| excl
  both -->|signs of androgens only| teen{"Adult?"}
  testo -->|normal| teen
  teen -->|no| risk["Increased risk:<br/>assess again later"]
  teen -->|yes| scan["Ultrasound or AMH,<br/>not both"]
  scan --> pos{"Polycystic<br/>ovaries?"}
  pos -->|yes| excl
  excl --> yes["Polycystic ovary<br/>syndrome"]
  yes --> after["Test glucose and lipids,<br/>measure blood pressure"]
```

Point at a box to see the recommendation behind it.

**Irregular** means under 21 or over 35 days, or fewer than 8 cycles a year, from 3 years after the first period. The pill hides raised androgens; it is stopped for at least 3 months before testing.
