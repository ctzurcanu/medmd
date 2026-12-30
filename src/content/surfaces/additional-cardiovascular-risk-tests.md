---
title: 'Additional tests for cardiovascular risk'
license: uspstf
diagram:
  summary: 'When the ankle–brachial index, high-sensitivity CRP or coronary calcium adds uncertain value to standard risk assessment.'
  topic: 'Heart and circulation'
  status: draft
  drafted: 2026-12-30
  conditions: [{ name: 'Peripheral artery disease' }, { name: 'Cardiovascular disease' }]
  specialties: [General practice, Cardiology, Vascular surgery]
  systems: [Cardiovascular system]
  stages: [Screening]
  patients: [Adults]
  boxes:
    start: [uspstf-cvd-extra-2018/scope]
    usual: [uspstf-cvd-extra-2018/baseline]
    more: [uspstf-cvd-extra-2018/extra]
    excludes: [uspstf-abi-2018/scope]
    outside: [uspstf-abi-2018/scope]
    index: [uspstf-abi-2018/test]
    pad: [uspstf-abi-2018/uncertain]
    ct: [uspstf-cvd-extra-2018/harm]
    gap: [uspstf-cvd-extra-2018/extra]
columns:
  - kind: text
    id: tx
    title: Diagram
    items:
      - { id: body, body: true, title: 'Additional tests for cardiovascular risk' }
  - { kind: evidence, id: ev, title: Recommendations }
  - kind: anatomy
    id: an
    title: Anatomy
    items:
      - { id: heart, label: Heart, select: ['TA98HEART:male:whole'], view: front }
links:
  - { from: 'box:ct', to: heart, type: shown-on-body }
---

```mermaid
flowchart TD
  start["Asymptomatic adult without<br/>known cardiovascular disease"] --> usual["Assess usual risk factors first"]
  usual --> more{"Additional test<br/>under consideration?"}
  more -->|Ankle–brachial index| excludes{"Severe chronic kidney disease<br/>or known leg artery disease?"}
  excludes -->|Yes| outside(["Outside the screening review"])
  excludes -->|No| index["Compare ankle and arm<br/>systolic pressures at rest"]
  index --> pad(["Benefit of screening for leg artery<br/>disease or cardiovascular risk unclear"])
  more -->|Coronary calcium| ct["Discuss radiation and<br/>incidental CT findings"]
  more -->|High-sensitivity CRP| gap(["Uncertain benefit beyond<br/>standard risk assessment"])
  ct --> gap
```

An improved risk prediction does not necessarily mean fewer heart attacks or strokes. Symptoms of leg ischaemia require clinical assessment. CRP stands for C-reactive protein.
