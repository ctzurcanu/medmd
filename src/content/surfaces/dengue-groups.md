---
title: 'Dengue: groups A to D'
license: cc-by-nc-sa-4.0
diagram:
  summary: 'Who drinks at home and who needs a drip.'
  topic: Infections
  status: draft
  drafted: 2026-12-27
  conditions: [{ name: 'Dengue' }]
  specialties: [Infectious diseases, Emergency medicine, General practice]
  systems: [Immune system, Blood]
  stages: [Treatment]
  patients: [Adults, Children]
  boxes:
    start: [br-dengue/e, br-dengue/g]
    sh: [br-dengue/d]
    gd: [br-dengue/d]
    warn: [br-dengue/e]
    gc: [br-dengue/c]
    bl: [br-dengue/b]
    gb: [br-dengue/b]
    hct: [br-dengue/b]
    ga: [br-dengue/a]
    imp: [br-dengue/c]
    out: [br-dengue/f]
columns:
  - kind: text
    id: tx
    title: Diagram
    items:
      - { id: body, body: true, title: 'Dengue: groups A to D' }
  - { kind: evidence, id: ev, title: Recommendations }
links: []
---

```mermaid
flowchart TD
  start["Dengue suspected: no aspirin<br/>or anti-inflammatory drugs"] --> sh{"Shock, severe bleeding<br/>or organ failure?"}
  sh -->|yes| gd["D: saline 20 ml/kg in 20 minutes,<br/>intensive care"]
  sh -->|no| warn{"Warning sign?"}
  warn -->|yes| gc["C: saline 10 ml/kg an hour<br/>for 2 hours, hospital"]
  gc --> imp{"Better?"}
  imp -->|no| gd
  imp -->|yes| out["Home when stable for 48 hours<br/>and platelets rise"]
  warn -->|no| bl{"Skin bleeding or<br/>special condition?"}
  bl -->|no| ga["A: drink a lot at<br/>home, back on day 5"]
  bl -->|yes| hct{"Haematocrit<br/>raised?"}
  hct -->|no| gb["B: at home with<br/>daily checks"]
  hct -->|yes| gc
```

Point at a box to see the recommendation behind it.

Warning signs: strong belly pain, vomiting, fluid in belly or chest, fainting on standing, large liver, bleeding from mucous membranes, drowsiness, rising haematocrit. Special conditions include pregnancy, babies, old age and long-term illness (general knowledge). See also [dengue](../dengue/).
