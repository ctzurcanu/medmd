---
title: 'Contrast leaks into the arm'
license: cc-by-4.0
diagram:
  summary: 'During a CT or MRI.'
  topic: Emergencies and surgery
  status: draft
  drafted: 2026-12-27
  conditions: [{ name: 'Contrast extravasation' }]
  specialties: [Radiology]
  systems: [Skin]
  stages: [Treatment]
  patients: [Adults]
  boxes:
    start: [esur-extrav-2022/tell, esur-extrav-2022/risk]
    stop: none
    up: [esur-extrav-2022/cons]
    sev: [esur-extrav-2022/sev]
    surg: [esur-extrav-2022/sev]
    watch: [esur-extrav-2022/obs]
    bet: [esur-extrav-2022/obs]
    home: none
columns:
  - kind: text
    id: tx
    title: Diagram
    items:
      - { id: body, body: true, title: 'Contrast leaks into the arm' }
  - { kind: evidence, id: ev, title: Recommendations }
links: []
---

```mermaid
flowchart TD
  start["Pain or swelling at the<br/>needle during injection"] --> stop["Stop the injection; try to<br/>draw back, remove needle"]
  stop --> up["Raise the arm,<br/>cool it, mark the edge"]
  up --> sev{"Blisters, numbness, cold<br/>fingers or growing pain?"}
  sev -->|yes| surg["Surgeon now, whatever<br/>the amount"]
  sev -->|no| watch["Watch"]
  watch --> bet{"Getting<br/>better?"}
  bet -->|yes| home["Home with written<br/>warning signs"]
  bet -->|no| sev
```

Point at a box to see the recommendation behind it.

Drawing back, marking and the exact warning signs are general knowledge.
