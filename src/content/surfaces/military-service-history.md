---
title: 'Did you serve in the military?'
license: us-government-work
diagram:
  summary: 'Questions for a veteran, each one after asking permission.'
  topic: Mental health and substance use
  anamnesis: "Habits, home, work and travel"
  status: draft
  drafted: 2026-12-28
  conditions: [{ name: 'Veterans health' }, { name: 'Military personnel' }]
  specialties: [General practice, Psychiatry]
  systems: [Whole body]
  stages: [Screening]
  patients: [Adults]
  boxes:
    start: none
    usual: none
    ok: [va-mhh-2026/gen]
    serv: [va-mhh-2026/serv]
    exp: [va-mhh-2026/exp]
    mind: [va-mhh-2026/mind]
    viol: [va-mhh-2026/viol]
    sui: [va-mhh-2026/sui]
    now: [va-mhh-2026/sui]
    home: [va-mhh-2026/home]
    plan: none
columns:
  - kind: text
    id: tx
    title: Diagram
    items:
      - { id: body, body: true, title: 'Did you serve in the military?' }
  - { kind: evidence, id: ev, title: Recommendations }
links: []
---

```mermaid
flowchart TD
  start{"Have you ever served<br/>in the military?"}
  start -->|no| usual["Usual<br/>history"]
  start -->|yes| ok["May I ask about it? Health,<br/>pain, medicines, worries"]
  ok --> serv["When, where, which work?<br/>Blows to the head?"]
  serv --> exp["Blast, noise, burning waste, chemicals,<br/>radiation: how long?"]
  exp --> mind["Nightmares, always on guard, numb,<br/>guilt, sadness, alcohol?"]
  mind --> viol["Violence or unwanted sexual<br/>experiences?"]
  viol --> sui{"Thoughts of harming<br/>yourself or others?"}
  sui -->|yes| now["Assess the risk<br/>today"]
  sui -->|no| home["Home: with whom, safe, could<br/>you lose it, need of care?"]
  now --> home
  home --> plan["Veterans' services, tests<br/>for what was found"]
  click now "/diagrams/suicide-questions"
```

Point at a box to see the recommendation behind it.

Burning waste and the last step are general knowledge.
