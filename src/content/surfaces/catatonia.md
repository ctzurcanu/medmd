---
title: 'Catatonia'
license: cc-by-4.0
diagram:
  summary: 'Still, silent or strange movements: test and treat.'
  topic: Mental health and substance use
  status: draft
  drafted: 2026-12-27
  conditions: [{ name: 'Catatonia' }]
  specialties: [Psychiatry, Neurology]
  systems: [Nervous system]
  stages: [Diagnosis, Treatment]
  patients: [Adults]
  boxes:
    start: [bap-catatonia-2023/dx]
    sure: [bap-catatonia-2023/dx]
    ch: [bap-catatonia-2023/chal]
    cau: [bap-catatonia-2023/med, bap-catatonia-2023/enc]
    wd: [bap-catatonia-2023/wd]
    re: [bap-catatonia-2023/wd]
    lo: [bap-catatonia-2023/bzd, bap-catatonia-2023/ap]
    ok: [bap-catatonia-2023/ect]
    ect: [bap-catatonia-2023/ect]
    go: none
columns:
  - kind: text
    id: tx
    title: Diagram
    items:
      - { id: body, body: true, title: 'Catatonia' }
  - { kind: evidence, id: ev, title: Recommendations }
  - kind: anatomy
    id: an
    title: Anatomy
    items:
      - { id: brain, label: Brain, latin: 'encephalon', select: ['ZA:collection:Brain'], view: side }
links:
  - { from: 'box:start', to: brain, type: shown-on-body }
---

```mermaid
flowchart TD
  start["Mute, not moving, odd postures<br/>or restless without aim"] --> sure{"3 or more<br/>signs?"}
  sure -->|unsure| ch["Lorazepam 1–2 mg:<br/>does it help?"]
  sure -->|yes| cau["Hospital: medical causes,<br/>medicines, EEG"]
  ch -->|yes| cau
  cau --> wd{"Benzodiazepine<br/>just stopped?"}
  wd -->|yes| re["Start it again"]
  wd -->|no| lo["Lorazepam, step by step;<br/>careful with antipsychotics"]
  lo --> ok{"Gone?"}
  ok -->|no| ect["Electroconvulsive<br/>therapy"]
  ok -->|yes| go["Treat the cause;<br/>stop slowly"]
```

Point at a box to see the recommendation behind it.

Speak to the person as if they understand everything: they often do. Fever with stiffness can be life-threatening.
