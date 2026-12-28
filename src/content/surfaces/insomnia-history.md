---
title: 'Bad sleep: what to ask'
license: cc-by-4.0
diagram:
  summary: 'A diary, the night and the day.'
  topic: Brain and nerves
  anamnesis: Asking about a symptom
  status: draft
  drafted: 2026-12-28
  conditions: [{ name: 'Sleep initiation and maintenance disorders' }]
  specialties: [General practice, Psychiatry]
  systems: [Nervous system]
  stages: [Diagnosis]
  patients: [Adults]
  boxes:
    start: none
    day: none
    enough: none
    long: [fr-insomnia-2026/hyg, fr-insomnia-2026/dia]
    rec: [fr-insomnia-2026/hyg]
    dia: [fr-insomnia-2026/dia, fr-insomnia-2026/ask]
    com: [fr-insomnia-2026/com]
    treat: [fr-insomnia-2026/com]
    snor: [fr-insomnia-2026/ref]
    own: none
columns:
  - kind: text
    id: tx
    title: Diagram
    items:
      - { id: body, body: true, title: 'Bad sleep: what to ask' }
  - { kind: evidence, id: ev, title: Recommendations }
links: []
---

```mermaid
flowchart TD
  start["Cannot fall asleep, wakes up,<br/>or wakes too early"] --> day{"Tired or troubled<br/>by day?"}
  day -->|no| enough["Short sleeper: no<br/>disorder"]
  day -->|yes| long{"For how<br/>long?"}
  long -->|short time| rec["Rules for good sleep;<br/>see again"]
  long -->|long or severe| dia["Diary: to bed, asleep, awake at night,<br/>up, naps; weekdays and weekends"]
  dia --> com{"Something<br/>behind it?"}
  com -->|"low mood, worry, pain, illness, medicine"| treat["Treat both; which<br/>came first?"]
  com -->|"snoring, pauses, restless legs"| snor["Sleep<br/>specialist"]
  com -->|no| own["Insomnia itself: behaviour<br/>therapy first"]
  click own "/diagrams/insomnia"
```

Point at a box to see the recommendation behind it.

The question about the day, the short sleeper and behaviour therapy first are general knowledge. Ask also about coffee, alcohol and screens.
