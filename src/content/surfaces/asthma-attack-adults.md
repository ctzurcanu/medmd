---
title: 'Asthma attack in adults'
license: za-ndoh
diagram:
  summary: 'Three levels, and what each gets.'
  topic: Lungs and breathing
  status: draft
  drafted: 2026-12-27
  conditions: [{ name: 'Asthma' }]
  specialties: [Pulmonology, General practice, Emergency medicine]
  systems: [Respiratory system]
  stages: [Treatment]
  patients: [Adults]
  boxes:
    start: [za-resp/a1]
    lev: [za-resp/a1, za-resp/a2, za-resp/a3]
    mi: [za-resp/a1]
    se: [za-resp/a2]
    li: [za-resp/a3]
    hr: [za-resp/a4]
    home: [za-resp/a1]
    ref: [za-resp/a4]
columns:
  - kind: text
    id: tx
    title: Diagram
    items:
      - { id: body, body: true, title: 'Asthma attack in adults' }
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
  start["Asthma attack: saturation,<br/>speech, peak flow"] --> lev{"How bad?"}
  lev -->|speaks in phrases,<br/>90% or more| mi["Salbutamol by spacer every<br/>20 minutes; prednisone 40 mg"]
  lev -->|speaks in words,<br/>under 90%| se["Oxygen, salbutamol and ipratropium<br/>by nebuliser, prednisone"]
  lev -->|silent chest,<br/>drowsy| li["Intensive care; add<br/>magnesium by vein"]
  mi --> hr{"Better after<br/>1 hour?"}
  se --> hr
  hr -->|yes| home["Prednisone 5 days; check<br/>daily treatment"]
  hr -->|no| ref["Refer; no sedatives"]
```

Point at a box to see the recommendation behind it.

Daily treatment is in [asthma in adults](../asthma-adults/).
