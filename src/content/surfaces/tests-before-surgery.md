---
title: 'Tests before planned surgery'
license: cc-by-nc-sa-4.0
diagram:
  summary: 'Healthy adults need few tests.'
  topic: Emergencies and surgery
  status: draft
  drafted: 2026-12-27
  conditions: [{ name: 'Preoperative care' }]
  specialties: [Anaesthesia, Surgery]
  systems: [Whole body]
  stages: [Diagnosis]
  patients: [Adults]
  boxes:
    start: none
    sick: [isa-pre-2022/who]
    spec: none
    old: [isa-pre-2022/val]
    use: [isa-pre-2022/val]
    size: none
    min: [isa-pre-2022/ecg]
    int: [isa-pre-2022/cre, isa-pre-2022/ecg, isa-pre-2022/cxr]
    maj: [isa-pre-2022/cre, isa-pre-2022/liv, isa-pre-2022/ecg, isa-pre-2022/cxr]
columns:
  - kind: text
    id: tx
    title: Diagram
    items:
      - { id: body, body: true, title: 'Tests before planned surgery' }
  - { kind: evidence, id: ev, title: Recommendations }
links: []
---

```mermaid
flowchart TD
  start["Story, examination,<br/>medicines"] --> sick{"Serious illness or<br/>new complaint?"}
  sick -->|yes| spec["Tests chosen for<br/>that illness"]
  sick -->|no| old{"Tests under a year old,<br/>nothing changed?"}
  old -->|yes| use["Use those ECG and<br/>X-ray results"]
  old -->|no| size{"How large is<br/>the operation?"}
  size -->|minor| min["ECG from<br/>45 years"]
  size -->|intermediate| int["Blood count, creatinine; ECG from 45,<br/>chest X-ray from 50 years"]
  size -->|major| maj["Blood count, creatinine, liver tests,<br/>ECG; chest X-ray from 50 years"]
```

Point at a box to see the recommendation behind it.

Blood count and the first two steps are general knowledge. Other countries ask for fewer X-rays and ECGs.
