---
title: 'Mountain sickness'
license: cc-by-4.0
diagram:
  summary: 'Headache, brain or lungs at high altitude.'
  topic: Emergencies and surgery
  status: draft
  drafted: 2026-12-27
  conditions: [{ name: 'Altitude sickness' }]
  specialties: [Emergency medicine]
  systems: [Nervous system, Respiratory system]
  stages: [Prevention, Treatment]
  patients: [Adults]
  boxes:
    start: [wms-2025/ibu]
    brain: [wms-2025/dexa]
    hace: [wms-2025/dexa]
    lung: none
    hape: [wms-2025/acno, wms-2025/dexa]
    mild: [wms-2025/ibu]
    ok: none
    down: none
    up: none
    prev: none
columns:
  - kind: text
    id: tx
    title: Diagram
    items:
      - { id: body, body: true, title: 'Mountain sickness' }
  - { kind: evidence, id: ev, title: Recommendations }
  - kind: anatomy
    id: an
    title: Anatomy
    items:
      - { id: brain, label: Brain, latin: 'encephalon', select: ['ZA:collection:Brain'], view: side }
      - { id: lungs, label: Lungs, latin: 'pulmones', select: ['TA98PULMONARY:male:whole'], view: front }
links:
  - { from: 'box:brain', to: brain, type: shown-on-body }
  - { from: 'box:lung', to: lungs, type: shown-on-body }
---

```mermaid
flowchart TD
  start["Above 2 500 m: headache, nausea,<br/>tired, bad sleep"] --> brain{"Confused or walking<br/>like drunk?"}
  brain -->|yes| hace["Brain swelling: down now, oxygen,<br/>dexamethasone"]
  brain -->|no| lung{"Breathless at rest,<br/>cough?"}
  lung -->|yes| hape["Lung oedema: down now, oxygen;<br/>nifedipine, not acetazolamide"]
  lung -->|no| mild["Do not go higher; rest; ibuprofen or<br/>paracetamol for the headache"]
  mild --> ok{"Better in<br/>a day?"}
  ok -->|no| down["Go down 300–1 000 m"]
  ok -->|yes| up["Go up slowly"]
  up --> prev["Next time: sleep at most 500 m higher<br/>each night; acetazolamide if at risk"]
```

Point at a box to see the recommendation behind it.

Heights, signs, nifedipine and prevention are general knowledge; the source is a review of the guidelines of the Wilderness Medical Society.
