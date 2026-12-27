---
title: 'Asthma in adults and adolescents'
license: cc-by-nc-sa-4.0
diagram:
  summary: 'Where to start by symptom score, and how to step up and down.'
  topic: Lungs and breathing
  status: draft
  drafted: 2026-12-27
  conditions: [{ name: 'Asthma' }]
  specialties: [Respiratory medicine, General practice, Allergology]
  systems: [Respiratory system]
  stages: [Treatment, Follow-up]
  patients: [Adults, Adolescents]
  boxes:
    start: [sina-asthma-2024/act]
    s1: [sina-asthma-2024/s1]
    s2: [sina-asthma-2024/s2]
    s3: [sina-asthma-2024/s3]
    rev: [sina-asthma-2024/fu]
    ok: [sina-asthma-2024/before]
    down: [sina-asthma-2024/down]
    up: [sina-asthma-2024/before]
    spec: [sina-asthma-2024/spec, sina-asthma-2024/s4]
    s5: [sina-asthma-2024/s5]
columns:
  - kind: text
    id: tx
    title: Diagram
    items:
      - { id: body, body: true, title: 'Asthma in adults and adolescents' }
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
  start{"Asthma confirmed:<br/>control test score?"} -->|20 or more| s1["Step 1: inhaled steroid with<br/>formoterol when needed"]
  start -->|16 to 19| s2["Step 2: low-dose steroid<br/>and LABA every day"]
  start -->|below 16| s3["Step 3: medium-dose<br/>steroid and LABA"]
  s1 --> rev["Review after<br/>1 to 3 months"]
  s2 --> rev
  s3 --> rev
  rev --> ok{"Controlled?"}
  ok -->|yes| down["Continue; step down slowly,<br/>every 3 to 6 months"]
  ok -->|no| up["Check technique, adherence and<br/>triggers, then go up a step"]
  up -->|after step 3| spec["Step 4: specialist;<br/>add a LAMA"]
  spec --> s5["Step 5: consider<br/>a biologic"]
```

Point at a box to see the recommendation behind it.

LABA means long-acting beta-agonist and LAMA long-acting muscarinic antagonist. A reliever inhaler alone, without an inhaled steroid, is no longer recommended.
