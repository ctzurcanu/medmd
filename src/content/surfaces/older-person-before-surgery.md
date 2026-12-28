---
title: 'Over 65 and an operation planned'
license: cc-by-4.0
diagram:
  summary: 'Memory, strength, food, mood, home: ask before.'
  topic: Hormones
  anamnesis: Before surgery
  status: draft
  drafted: 2026-12-28
  conditions: [{ name: 'Preoperative care' }, { name: 'Frailty' }, { name: 'Aged' }]
  specialties: [Anaesthesia, Geriatrics, Surgery]
  systems: [Whole body]
  stages: [Diagnosis, Prevention]
  patients: [Older people]
  boxes:
    mem: [prime-2020/cog, prime-2020/del]
    walk: [prime-2020/fall, prime-2020/frail]
    eat: [prime-2020/nut]
    swal_: [prime-2020/swal]
    mood: [prime-2020/dep]
    pain_: [prime-2020/pain]
    home_: [prime-2020/soc]
    weak: [prime-2020/pre]
    plan_: [prime-2020/del]
    start: none
    pre: none
    go: none
columns:
  - kind: text
    id: tx
    title: Diagram
    items:
      - { id: body, body: true, title: 'Over 65 and an operation planned' }
  - { kind: evidence, id: ev, title: Recommendations }
links: []
---

```mermaid
flowchart TD
  start["Operation planned,<br/>65 or older"] --> mem["Memory test for everyone,<br/>also without complaints"]
  mem --> walk["Any falls? Dizzy on standing?<br/>Slow, tired, weak?"]
  walk --> eat["Lost weight in the last 6 months?<br/>How is the appetite?"]
  eat --> swal_["Cough when eating?<br/>Pneumonia before?"]
  swal_ --> mood["Low mood?"]
  mood --> pain_["Pain now, and which<br/>medicines for it?"]
  pain_ --> home_["Who helps at home<br/>afterwards?"]
  home_ --> weak{"Something<br/>found?"}
  weak -->|yes| pre["Use the weeks before: training,<br/>food, treatment, help arranged"]
  weak -->|no| go["Plan the<br/>operation"]
  pre --> plan_["Tell the ward: risk of confusion,<br/>falls, swallowing"]
  click mem "/diagrams/memory-concern-history"
```

Point at a box to see the recommendation behind it.

The wording of the questions is general knowledge.
