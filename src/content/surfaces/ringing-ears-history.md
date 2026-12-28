---
title: 'Ringing in the ears: what to ask'
license: us-public-domain
diagram:
  summary: 'One ear or both, pulsing or not, since when?'
  topic: Skin and allergy
  anamnesis: Asking about a symptom
  status: draft
  drafted: 2026-12-28
  conditions: [{ name: 'Tinnitus' }]
  specialties: [Otorhinolaryngology, General practice]
  systems: [Sense organs]
  stages: [Diagnosis]
  patients: [Adults]
  boxes:
    short_: [va-tinnitus-2024/short]
    em: [va-tinnitus-2024/em, va-tinnitus-2024/day]
    today: [va-tinnitus-2024/em, va-tinnitus-2024/day]
    urg: [va-tinnitus-2024/urg]
    ent: [va-tinnitus-2024/urg]
    how: [va-tinnitus-2024/ask]
    also_: [va-tinnitus-2024/also]
    life: [va-tinnitus-2024/ask]
    start: none
    ok: none
    test_: none
columns:
  - kind: text
    id: tx
    title: Diagram
    items:
      - { id: body, body: true, title: 'Ringing in the ears: what to ask' }
  - { kind: evidence, id: ev, title: Recommendations }
links: []
---

```mermaid
flowchart TD
  start["Noise in the ear"] --> short_{"Under 5 minutes,<br/>then gone?"}
  short_ -->|yes| ok["Common and<br/>harmless"]
  short_ -->|no| em{"Sudden hearing loss, paralysis,<br/>head injury, wish to die?"}
  em -->|yes| today["Emergency:<br/>today"]
  em -->|no| urg{"Pain, discharge, dizzy, or<br/>beats like the pulse?"}
  urg -->|yes| ent["Ear specialist<br/>soon"]
  urg -->|no| how["Which side, since when, always?<br/>What does it sound like?"]
  how --> also_["Noise at work, blasts, medicines,<br/>jaw, neck, hearing worse?"]
  also_ --> life["Sleep, work, mood: how much<br/>does it disturb?"]
  life --> test_["Hearing test"]
  click today "/diagrams/sudden-hearing-loss"
  click test_ "/diagrams/tinnitus"
```

Point at a box to see the recommendation behind it.

The wording is general knowledge.
