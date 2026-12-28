---
title: 'Fever in tick season: what to ask'
license: cdc-public-domain
diagram:
  summary: 'No bite remembered does not mean no bite.'
  topic: Infections
  anamnesis: "Habits, home, work and travel"
  status: draft
  drafted: 2026-12-28
  conditions: [{ name: 'Tick-borne diseases' }, { name: 'Rickettsia infections' }]
  specialties: [Infectious diseases, General practice]
  systems: [Immune system, Skin]
  stages: [Diagnosis]
  patients: [Adults, Children]
  boxes:
    start: [cdc-tick-2016/out]
    q1: [cdc-tick-2016/out, cdc-tick-2016/trav]
    bite: [cdc-tick-2016/bite]
    oth: [cdc-tick-2016/oth]
    time: [cdc-tick-2016/time]
    sus: [cdc-tick-2016/rash]
    dox: [cdc-tick-2016/dox]
    low: none
columns:
  - kind: text
    id: tx
    title: Diagram
    items:
      - { id: body, body: true, title: 'Fever in tick season: what to ask' }
  - { kind: evidence, id: ev, title: Recommendations }
links: []
---

```mermaid
flowchart TD
  start["Fever, headache, muscle pain<br/>in the warm season"] --> q1["In the past 2 weeks: garden, grass,<br/>woods, farm, camping, travel?"]
  q1 --> bite["Tick seen? Many do not<br/>remember any"]
  bite --> oth["Dog with ticks or ill?<br/>Others ill at home or work?"]
  oth --> time["How many days between exposure and<br/>fever? Usually 3–14"]
  time --> sus{"Does it fit, even<br/>without a rash?"}
  sus -->|yes| dox["Doxycycline now, also for children;<br/>blood tests after"]
  sus -->|no| low["Other causes; ask again<br/>if a rash appears"]
  click dox "/diagrams/fever-after-tick-bite"
```

Point at a box to see the recommendation behind it.

For the United States. In Europe ask also for a slowly growing red ring (Lyme disease): general knowledge.
