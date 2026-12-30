---
title: "Planning care for adolescents with obesity"
license: cc-by-nc-sa-3.0-igo
diagram:
  summary: "How to combine nutrition, movement and behavioural care and decide whether to include a digital tool."
  topic: Children and adolescents
  status: draft
  drafted: 2026-12-30
  conditions: [{ name: "Adolescent obesity" }]
  specialties: ["Paediatrics", "Endocrinology", "Nutrition"]
  systems: ["Endocrine system"]
  stages: ["Treatment"]
  patients: ["Adolescents"]
  boxes:
    start: [who-obesity-adolescents-2026/plan]
    team: [who-obesity-adolescents-2026/plan]
    eating: [who-obesity-adolescents-2026/food]
    active: [who-obesity-adolescents-2026/activity]
    support: [who-obesity-adolescents-2026/behaviour]
    fit: [who-obesity-adolescents-2026/digital]
    tool: [who-obesity-adolescents-2026/digital]
    core: [who-obesity-adolescents-2026/plan]
columns:
  - kind: text
    id: tx
    title: Diagram
    items:
      - { id: body, body: true, title: "Planning care for adolescents with obesity" }
  - { kind: evidence, id: ev, title: Recommendations }
links: []
---

```mermaid
flowchart TD
  start["Discuss health, interests and family resources"]
  team["Plan supervised care with the adolescent and caregivers"]
  eating["Adapt meals to food preferences and daily routines"]
  active["Choose activities that fit sleep and school routines"]
  support["Agree on a type and duration of behaviour support"]
  fit{"Would a digital tool fit the plan?"}
  tool["Choose a tool together and agree on daily use"]
  core["Continue the combined programme"]
  start --> team
  team --> eating
  team --> active
  team --> support
  eating --> fit
  active --> fit
  support --> fit
  fit -->|Yes| tool
  fit -->|No| core
  tool --> core
```

For ages 10–19 with established obesity. Involve the adolescent and caregivers in choosing goals and activities that fit everyday life. The digital option is an adjunct to supervised care.
