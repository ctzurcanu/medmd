---
title: 'Diabetic foot ulcer: are the arteries good enough?'
license: cc-by-4.0
diagram:
  summary: 'Pressures that mean urgent help.'
  topic: Hormones
  status: draft
  drafted: 2026-12-27
  conditions: [{ name: 'Diabetic foot ulcer' }, { name: 'Peripheral artery disease' }]
  specialties: [Endocrinology, Vascular surgery, General practice]
  systems: [Cardiovascular system, Endocrine system, Skin]
  stages: [Diagnosis]
  patients: [Adults]
  boxes:
    start: [dfa-pad-2022/test]
    inf: [dfa-pad-2022/inf]
    now: [dfa-pad-2022/inf, dfa-pad-2022/urg, dfa-pad-2022/team]
    low: [dfa-pad-2022/urg]
    care: [dfa-pad-2022/test]
    heal: [dfa-pad-2022/six]
    im: [dfa-pad-2022/six, dfa-pad-2022/team]
    go: none
columns:
  - kind: text
    id: tx
    title: Diagram
    items:
      - { id: body, body: true, title: 'Diabetic foot ulcer: are the arteries good enough?' }
  - { kind: evidence, id: ev, title: Recommendations }
  - kind: anatomy
    id: an
    title: Anatomy
    items:
      - { id: tibia, label: Shin bone, latin: 'tibia', select: ['TA98BODY:A02.5.06.001'], view: front }
links:
  - { from: 'box:start', to: tibia, type: shown-on-body }
---

```mermaid
flowchart TD
  start["Foot ulcer in diabetes: ankle<br/>and toe pressures"] --> inf{"Poor arteries<br/>and infection?"}
  inf -->|yes| now["Hospital today"]
  inf -->|no| low{"Toe under 30, ankle under 50 mmHg<br/>or index under 0.5?"}
  low -->|yes| now
  low -->|no| care["Good wound care<br/>and offloading"]
  care --> heal{"Healing after<br/>4–6 weeks?"}
  heal -->|no| im["Pictures of the vessels;<br/>open them?"]
  heal -->|yes| go["Go on"]
```

Point at a box to see the recommendation behind it.

Stiff arteries in diabetes can make the ankle pressure look normal: the toe pressure is safer. See [diabetic foot ulcer](../diabetic-foot-ulcer/).
