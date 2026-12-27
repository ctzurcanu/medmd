---
title: 'A hernia that is stuck'
license: cc-by-4.0
diagram:
  summary: 'Signs of strangulation and how it is repaired.'
  topic: Emergencies and surgery
  status: draft
  drafted: 2026-12-27
  conditions: [{ name: 'Hernia' }, { name: 'Strangulated hernia' }]
  specialties: [Surgery, Emergency medicine]
  systems: [Digestive system]
  stages: [Diagnosis, Treatment]
  patients: [Adults]
  boxes:
    start: [wses-hernia-2017/pred]
    str: [wses-hernia-2017/imm]
    now: [wses-hernia-2017/imm]
    lap: [wses-hernia-2017/lap, wses-hernia-2017/mesh]
    bow: none
    mesh: [wses-hernia-2017/mesh]
    dirt: [wses-hernia-2017/small]
    shock: [wses-hernia-2017/open]
columns:
  - kind: text
    id: tx
    title: Diagram
    items:
      - { id: body, body: true, title: 'A hernia that is stuck' }
  - { kind: evidence, id: ev, title: Recommendations }
  - kind: anatomy
    id: an
    title: Anatomy
    items:
      - { id: small-intestine, label: Small intestine, latin: 'intestinum tenue', select: ['ZA:Duodenum', 'ZA:Jejunum', 'LOCAL:male:small_intestine_illium'], view: front }
links:
  - { from: 'box:start', to: small-intestine, type: shown-on-body }
---

```mermaid
flowchart TD
  start["Painful hernia that does not go back:<br/>examine, lactate, CT"] --> str{"Strangulation<br/>suspected?"}
  str -->|yes| now["Operate<br/>immediately"]
  str -->|no| lap["Urgent repair, can be<br/>laparoscopic, with mesh"]
  now --> bow{"State of the<br/>abdomen?"}
  bow -->|clean| mesh["Synthetic mesh"]
  bow -->|dead bowel with spillage| dirt["Direct repair below 3 cm;<br/>else biological mesh"]
  bow -->|septic shock| shock["Leave the<br/>abdomen open"]
```

Point at a box to see the recommendation behind it.

The 2017 edition of the guideline.
