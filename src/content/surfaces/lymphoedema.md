---
title: 'Lymphoedema: swollen arm or leg'
license: cc-by-nc-4.0
diagram:
  summary: 'Compression every day, and care for the skin.'
  topic: Heart and circulation
  status: draft
  drafted: 2026-12-27
  conditions: [{ name: 'Lymphoedema' }]
  specialties: [Vascular surgery, Rehabilitation]
  systems: [Cardiovascular system, Skin]
  stages: [Treatment]
  patients: [Adults]
  boxes:
    start: [avf-lymph-2022/clin, avf-lymph-2022/risk]
    red: none
    clot: none
    inf: none
    cell: none
    two: [avf-lymph-2022/mld, avf-lymph-2022/comp]
    keep: [avf-lymph-2022/comp, avf-lymph-2022/pump]
    surg: [avf-lymph-2022/surg]
columns:
  - kind: text
    id: tx
    title: Diagram
    items:
      - { id: body, body: true, title: 'Lymphoedema: swollen arm or leg' }
  - { kind: evidence, id: ev, title: Recommendations }
links: []
---

```mermaid
flowchart TD
  start["Arm or leg swollen for months,<br/>skin of the toes cannot be lifted"] --> red{"Sudden, painful,<br/>or one new leg?"}
  red -->|yes| clot["Exclude a clot<br/>or a tumour"]
  red -->|no| inf{"Red, hot,<br/>with fever?"}
  inf -->|yes| cell["Antibiotic: skin<br/>infection"]
  inf -->|no| two["2–4 weeks: bandages, drainage<br/>by hand, exercise, skin care"]
  cell --> two
  two --> keep["Then made-to-measure compression<br/>every day; perhaps a pump"]
  keep -->|still growing| surg["Ask a centre<br/>about surgery"]
```

Point at a box to see the recommendation behind it.

The skin sign, warning signs, infection and the 2–4 weeks are general knowledge. Swimming, moving and a healthy weight help.
