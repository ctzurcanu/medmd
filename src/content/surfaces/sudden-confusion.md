---
title: 'Sudden confusion in hospital (delirium)'
license: cc-by-4.0
diagram:
  summary: 'Test, look for danger, calm surroundings.'
  topic: Brain and nerves
  status: draft
  drafted: 2026-12-27
  conditions: [{ name: 'Delirium' }]
  specialties: [Geriatrics, Neurology]
  systems: [Nervous system]
  stages: [Diagnosis, Treatment]
  patients: [Older people, Adults]
  boxes:
    start: none
    at: [sign-delirium-2019/at]
    pos: [sign-delirium-2019/at]
    prev: [sign-delirium-2019/pack, sign-delirium-2019/move]
    dang: [sign-delirium-2019/danger]
    fix: [sign-delirium-2019/danger]
    cause: none
    calm: [sign-delirium-2019/pack, sign-delirium-2019/fam, sign-delirium-2019/move]
    note: [sign-delirium-2019/doc, sign-delirium-2019/cog]
columns:
  - kind: text
    id: tx
    title: Diagram
    items:
      - { id: body, body: true, title: 'Sudden confusion in hospital (delirium)' }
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
  start["Newly confused, sleepy<br/>or restless"] --> at["4AT test"]
  at --> pos{"4 points<br/>or more?"}
  pos -->|no| prev["Prevent: glasses, hearing aid,<br/>sleep, drinking, moving"]
  pos -->|yes| dang{"Low oxygen, pressure or<br/>glucose, or poisoning?"}
  dang -->|yes| fix["Treat<br/>at once"]
  dang -->|no| cause["Look for infection, pain, full bladder,<br/>constipation, medicines"]
  fix --> cause
  cause --> calm["Calm, light, clock, family;<br/>no change of ward"]
  calm --> note["Write it down; check<br/>memory later"]
```

Point at a box to see the recommendation behind it.

The list of causes and 4 points are general knowledge. Sedatives only when there is danger. After an operation see [postoperative delirium](../postoperative-delirium/).
