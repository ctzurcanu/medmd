---
title: 'Dengue in people on blood thinners'
license: cc-by-nc-sa-4.0
diagram:
  summary: 'Platelet count decides.'
  topic: Infections
  status: draft
  drafted: 2026-12-27
  conditions: [{ name: 'Dengue' }]
  specialties: [Infectious diseases, Cardiology, Haematology]
  systems: [Blood, Cardiovascular system]
  stages: [Treatment]
  patients: [Adults]
  boxes:
    start: [br-dengue/h, br-dengue/i]
    bl: [br-dengue/j]
    stop: [br-dengue/j]
    pl: [br-dengue/h, br-dengue/i]
    hi: [br-dengue/h, br-dengue/i]
    mid: [br-dengue/h, br-dengue/i]
    lo: [br-dengue/h, br-dengue/i]
    re: [br-dengue/h]
columns:
  - kind: text
    id: tx
    title: Diagram
    items:
      - { id: body, body: true, title: 'Dengue in people on blood thinners' }
  - { kind: evidence, id: ev, title: Recommendations }
links: []
---

```mermaid
flowchart TD
  start["Dengue in a person with a<br/>recent stent or on warfarin"] --> bl{"Moderate or severe<br/>bleeding?"}
  bl -->|yes| stop["Stop; platelets, or plasma<br/>and vitamin K"]
  bl -->|no| pl{"Platelets?"}
  pl -->|over 50,000| hi["Go on; count<br/>often"]
  pl -->|30,000–50,000| mid["Hospital: stent, go on;<br/>warfarin, change to heparin"]
  pl -->|under 30,000| lo["Stop, count<br/>every day"]
  lo --> re["Start again above<br/>50,000"]
```

Point at a box to see the recommendation behind it.

The benefit and risk are weighed with a cardiologist (general knowledge).
