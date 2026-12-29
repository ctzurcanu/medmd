---
title: 'Before telling a memory diagnosis: ask'
license: cc-by-nc-4.0
diagram:
  summary: 'What does the person see, and want to know?'
  topic: Brain and nerves
  anamnesis: Older people
  status: draft
  drafted: 2026-12-29
  conditions: [{ name: 'Dementia' }, { name: 'Truth disclosure' }]
  specialties: [Neurology, Geriatrics, General practice]
  systems: [Nervous system]
  stages: [Diagnosis]
  patients: [Older people]
  boxes:
    with_: [penn-disclosure-2024/early]
    see_: [penn-disclosure-2024/perc]
    cause: [penn-disclosure-2024/perc]
    want_: [penn-disclosure-2024/inv]
    part: [penn-disclosure-2024/inv]
    tell_: [penn-disclosure-2024/know]
    feel_: [penn-disclosure-2024/emo]
    up: [penn-disclosure-2024/calm]
    sum_: [penn-disclosure-2024/sum]
    less: none
columns:
  - kind: text
    id: tx
    title: Diagram
    items:
      - { id: body, body: true, title: 'Before telling a memory diagnosis: ask' }
  - { kind: evidence, id: ev, title: Recommendations }
links: []
---

```mermaid
flowchart TD
  with_["With someone close, if the person<br/>agrees. Quiet room"] --> see_["Is your memory the same<br/>as last time?"]
  see_ --> cause["What do you think<br/>is the cause?"]
  cause --> want_{"Would you like<br/>to know it?"}
  want_ -->|no| part["Ask why. What would you<br/>like to talk about?"]
  want_ -->|yes| up{"Very upset<br/>by the talk?"}
  up -->|yes| less["Tell a little;<br/>come back soon"]
  up -->|no| tell_["Name it, in plain words.<br/>Pause for questions"]
  tell_ --> feel_["How do you feel about it?<br/>Ask both"]
  feel_ --> sum_["Next steps on paper;<br/>date of next visit"]
  part --> sum_
  less --> sum_
  click see_ "/diagrams/memory-concern-history"
  click want_ "/diagrams/bad-news-conversation"
```

Point at a box to see the recommendation behind it.


