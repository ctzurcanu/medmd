---
title: 'Collapsed lung without injury'
license: cc-by-4.0
diagram:
  summary: 'Primary spontaneous pneumothorax: needle, small tube or nothing.'
  topic: Lungs and breathing
  status: draft
  drafted: 2026-12-27
  conditions: [{ name: 'Pneumothorax' }]
  specialties: [Pulmonology, Emergency medicine]
  systems: [Respiratory system]
  stages: [Treatment]
  patients: [Adults]
  boxes:
    start: none
    ten: [splf-psp-2023/ten]
    nee: [splf-psp-2023/ten]
    big: [splf-psp-2023/big]
    sm: [splf-psp-2023/sm]
    h1: [splf-psp-2023/sm]
    air: [splf-psp-2023/air, splf-psp-2023/tube]
    st: [splf-psp-2023/home]
    h2: [splf-psp-2023/home]
    adm: none
columns:
  - kind: text
    id: tx
    title: Diagram
    items:
      - { id: body, body: true, title: 'Collapsed lung without injury' }
  - { kind: evidence, id: ev, title: Recommendations }
  - kind: anatomy
    id: an
    title: Anatomy
    items:
      - { id: lungs, label: Lungs, latin: 'pulmones', select: ['TA98PULMONARY:male:whole'], view: front }
links:
  - { from: 'box:start', to: lungs, type: shown-on-body }
---

```mermaid
flowchart TD
  start["Sudden chest pain and breathlessness:<br/>air around the lung"] --> ten{"Severe distress or<br/>low blood pressure?"}
  ten -->|yes| nee["Needle at once"]
  ten -->|no| big{"Large or breathless?"}
  nee --> air["Remove the air by needle<br/>or small tube"]
  big -->|yes| air
  big -->|no| sm["Watch for 4 hours"]
  sm -->|unchanged| h1["Home, no procedure"]
  air --> st{"Stable?"}
  st -->|yes| h2["Home with a<br/>one-way valve"]
  st -->|no| adm["Stay in hospital"]
```

Point at a box to see the recommendation behind it.

For healthy lungs only: with COPD or other lung disease the rules are stricter. No flying or diving until cleared.
