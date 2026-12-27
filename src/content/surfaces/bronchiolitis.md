---
title: 'Bronchiolitis in infants'
license: cc-by-4.0
diagram:
  summary: 'Mostly supportive care: oxygen, feeding and few tests.'
  topic: Children and adolescents
  status: draft
  drafted: 2026-12-27
  conditions: [{ name: 'Bronchiolitis' }]
  specialties: [Paediatrics, General practice]
  systems: [Respiratory system]
  stages: [Diagnosis, Treatment]
  patients: [Infants]
  boxes:
    start: none
    dx: [bronchiolitis-italy-2023/dx, bronchiolitis-italy-2023/notest]
    sev: [bronchiolitis-italy-2023/adm]
    home: [bronchiolitis-italy-2023/nose, bronchiolitis-italy-2023/feed, bronchiolitis-italy-2023/prev]
    ward: [bronchiolitis-italy-2023/nose, bronchiolitis-italy-2023/feed]
    avoid: [bronchiolitis-italy-2023/no, bronchiolitis-italy-2023/noab, bronchiolitis-italy-2023/nophys]
    o2: [bronchiolitis-italy-2023/o2]
    give: [bronchiolitis-italy-2023/o2]
    fail: [bronchiolitis-italy-2023/hf, bronchiolitis-italy-2023/icu]
    hf: [bronchiolitis-italy-2023/hf]
    icu: [bronchiolitis-italy-2023/icu]
    out: [bronchiolitis-italy-2023/home]
columns:
  - kind: text
    id: tx
    title: Diagram
    items:
      - { id: body, body: true, title: 'Bronchiolitis in infants' }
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
  start["Infant with cold, cough<br/>and fast breathing"] --> dx["Diagnosis by examination;<br/>no routine tests"]
  dx --> sev{"Moderate or severe, or<br/>risk factors?"}
  dx --> avoid["Not advised: salbutamol,<br/>adrenaline, steroids,<br/>routine antibiotics"]
  sev -->|no| home["At home: clear the nose,<br/>offer feeds, no smoke"]
  sev -->|yes| ward["Consider admission: clear<br/>the nose, keep feeding"]
  ward --> o2{"Saturation stays<br/>below 92%?"}
  o2 -->|yes| give["Oxygen"]
  o2 -->|no| out["Home when stable, above 93%<br/>and drinking well"]
  give --> fail{"Not enough?"}
  fail -->|no| out
  fail -->|yes| hf["High-flow<br/>oxygen"]
  hf -->|still failing, apnoea| icu["Intensive care"]
  hf -->|better| out
```

Point at a box to see the recommendation behind it.

Fluids go by nasogastric tube or into a vein when the infant cannot drink.
