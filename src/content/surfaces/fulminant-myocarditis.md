---
title: 'Sudden severe inflammation of the heart'
license: cc-by-4.0
diagram:
  summary: 'Fulminant myocarditis: young, a virus, then shock.'
  topic: Heart and circulation
  status: draft
  drafted: 2026-12-28
  conditions: [{ name: 'Myocarditis' }]
  specialties: [Cardiology, Intensive care]
  systems: [Cardiovascular system]
  stages: [Treatment]
  patients: [Adults]
  boxes:
    start: [csc-myocarditis-2018/def]
    test: none
    shock: [csc-myocarditis-2018/def]
    ward: none
    icu: [csc-myocarditis-2018/life]
    mach: [csc-myocarditis-2018/life]
    imm: [csc-myocarditis-2018/imm, csc-myocarditis-2018/av]
    rec: none
columns:
  - kind: text
    id: tx
    title: Diagram
    items:
      - { id: body, body: true, title: 'Sudden severe inflammation of the heart' }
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
  start["Days after a virus: chest pain, breathless,<br/>faint, very tired"] --> test["ECG, troponin, ultrasound of the heart;<br/>exclude a blocked artery"]
  test --> shock{"Low pressure, dangerous rhythm,<br/>heart pumps badly?"}
  shock -->|no| ward["Monitor in hospital for days:<br/>it can turn fast"]
  shock -->|yes| icu["Intensive care in a centre with<br/>heart support machines"]
  ward -->|worse| icu
  icu --> mach["Balloon pump or ECMO early;<br/>help with breathing, blood filter"]
  icu --> imm["Steroid and immunoglobulin;<br/>oseltamivir for influenza"]
  mach --> rec["Often full recovery; no sport<br/>for 3–6 months"]
  imm --> rec
```

Point at a box to see the recommendation behind it.

Tests, monitoring and the advice on sport are general knowledge. Read from the summary part of the article; other countries use steroid only for some types.
