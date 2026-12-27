---
title: 'A cyst in the pancreas'
license: cc-by-nc-4.0
diagram:
  summary: 'Operate, look closer or follow.'
  topic: Digestive system
  status: draft
  drafted: 2026-12-27
  conditions: [{ name: 'Pancreatic cyst' }]
  specialties: [Gastroenterology, Surgery]
  systems: [Digestive system]
  stages: [Diagnosis, Follow-up]
  patients: [Adults]
  boxes:
    start: [pcn-2018/mri]
    abs: [pcn-2018/abs]
    op: [pcn-2018/abs]
    rel: [pcn-2018/rel]
    eus: [pcn-2018/eus, pcn-2018/rel]
    six: [pcn-2018/six]
    fu: [pcn-2018/fu]
columns:
  - kind: text
    id: tx
    title: Diagram
    items:
      - { id: body, body: true, title: 'A cyst in the pancreas' }
  - { kind: evidence, id: ev, title: Recommendations }
  - kind: anatomy
    id: an
    title: Anatomy
    items:
      - { id: pancreas, label: Pancreas, latin: 'pancreas', select: ['ZA:Pancreas'], view: front }
links:
  - { from: 'box:start', to: pancreas, type: shown-on-body }
---

```mermaid
flowchart TD
  start["Mucinous cyst (IPMN)<br/>on MRI"] --> abs{"Jaundice, solid part, nodule 5 mm<br/>or duct 10 mm?"}
  abs -->|yes| op["Operation, if fit"]
  abs -->|no| rel{"Over 4 cm, growing 5 mm a year,<br/>duct 5–9 mm or symptoms?"}
  rel -->|yes| eus["Endoscopic ultrasound;<br/>discuss operation"]
  rel -->|no| fu["Check at 6 months,<br/>then every year"]
  eus -->|no operation| six["Check every<br/>6 months"]
```

Point at a box to see the recommendation behind it.

Follow-up stops when surgery is no longer an option. Other kinds of cysts have other rules.
