---
title: 'Faith and what gives strength: how to ask'
license: cc-by-nc-4.0
diagram:
  summary: 'Four questions, about five minutes.'
  topic: Mental health and substance use
  anamnesis: "Habits, home, work and travel"
  status: draft
  drafted: 2026-12-28
  conditions: [{ name: 'Spirituality' }]
  specialties: [Psychiatry, General practice, Palliative care]
  systems: [Whole body]
  stages: [Diagnosis]
  patients: [Adults]
  boxes:
    start: [br-spirit-2024/when, br-spirit-2024/open]
    q1: [br-spirit-2024/q1]
    q4b: [br-spirit-2024/q4]
    q2: [br-spirit-2024/q2]
    q3: [br-spirit-2024/q3]
    q4: [br-spirit-2024/q4]
    hard: [br-spirit-2024/neg]
    talk: [br-spirit-2024/neg]
    use: [br-spirit-2024/open]
columns:
  - kind: text
    id: tx
    title: Diagram
    items:
      - { id: body, body: true, title: 'Faith and what gives strength: how to ask' }
  - { kind: evidence, id: ev, title: Recommendations }
links: []
---

```mermaid
flowchart TD
  start["After family, work<br/>and interests"] --> q1{"Are you a spiritual or<br/>religious person?"}
  q1 -->|no| q4b["What gives you strength<br/>and meaning?"]
  q1 -->|yes| q2["How important is<br/>it in your life?"]
  q2 --> q3["Do you belong to a<br/>community? Does it help?"]
  q3 --> q4["Does it give you strength<br/>in hard times?"]
  q4 --> hard{"Guilt, conflict, or against<br/>the treatment?"}
  hard -->|yes| talk["Talk about it with respect; offer<br/>a chaplain or own clergy"]
  hard -->|no| use["Note what helps; ask what care<br/>should take into account"]
  q4b --> use
```

Point at a box to see the recommendation behind it.

The offer of a chaplain is general knowledge.
