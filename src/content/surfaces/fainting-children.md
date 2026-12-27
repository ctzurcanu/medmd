---
title: 'Fainting in children and adolescents'
license: cc-by-4.0
diagram:
  summary: 'Usually harmless; three signs that point to the heart.'
  topic: Children and adolescents
  status: draft
  drafted: 2026-12-27
  conditions: [{ name: 'Syncope' }]
  specialties: [Cardiology, Paediatrics]
  systems: [Cardiovascular system, Nervous system]
  stages: [Diagnosis, Treatment]
  patients: [Children, Adolescents]
  boxes:
    start: none
    ecg: [cn-syncope-2024/warn]
    heart: [cn-syncope-2024/warn]
    card: [cn-syncope-2024/warn]
    test: [cn-syncope-2024/test]
    adv: [cn-syncope-2024/trig, cn-syncope-2024/water]
    train: [cn-syncope-2024/towel, cn-syncope-2024/ex]
    ok: [cn-syncope-2024/fu]
    on: [cn-syncope-2024/fu]
    med: [cn-syncope-2024/med]
columns:
  - kind: text
    id: tx
    title: Diagram
    items:
      - { id: body, body: true, title: 'Fainting in children and adolescents' }
  - { kind: evidence, id: ev, title: Recommendations }
  - kind: anatomy
    id: an
    title: Anatomy
    items:
      - { id: heart, label: Heart, latin: 'cor', select: ['TA98HEART:male:whole'] }
links:
  - { from: 'box:heart', to: heart, type: shown-on-body }
---

```mermaid
flowchart TD
  start["Short loss of consciousness,<br/>quickly well again"] --> ecg["ECG<br/>for everyone"]
  ecg --> heart{"During exercise, sudden death in<br/>the family, or ECG abnormal?"}
  heart -->|yes| card["Heart doctor now;<br/>no sport until then"]
  heart -->|no| test["Blood pressure and pulse<br/>lying, then standing"]
  test --> adv["Avoid long standing and heat;<br/>drink enough, salt with meals"]
  adv --> train["Rub arms and legs twice a day;<br/>exercise for 3 months"]
  train --> ok{"Better after<br/>1–3 months?"}
  ok -->|yes| on["Go on"]
  ok -->|no| med["Tilt test; perhaps<br/>a medicine"]
```

Point at a box to see the recommendation behind it.

At the first signs lie down or cross the legs and tense the muscles. That, and no sport until the heart is checked, are general knowledge.
