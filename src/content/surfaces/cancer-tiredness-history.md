---
title: 'Tired with or after cancer: what to ask'
license: cc-by-nc-4.0
diagram:
  summary: 'More than being short of sleep.'
  topic: Cancer
  anamnesis: Asking about a symptom
  status: draft
  drafted: 2026-12-29
  conditions: [{ name: 'Fatigue' }, { name: 'Neoplasms' }]
  specialties: [Oncology, General practice, Rehabilitation]
  systems: [Whole body]
  stages: [Screening, Follow-up]
  patients: [Adults]
  boxes:
    num: [crf-2022/one]
    high: [crf-2022/screen]
    rest_: [crf-2022/def]
    think_: [crf-2022/crit]
    mood_: [crf-2022/dep]
    tool: [crf-2022/full]
    again: none
    stop_: none
    other: none
    dep_: none
columns:
  - kind: text
    id: tx
    title: Diagram
    items:
      - { id: body, body: true, title: 'Tired with or after cancer: what to ask' }
  - { kind: evidence, id: ev, title: Recommendations }
links: []
---

```mermaid
flowchart TD
  num["How tired were you this week,<br/>0 to 10?"] --> high{"More than<br/>a little?"}
  high -->|no| again["Ask again at<br/>the next visit"]
  high -->|yes| rest_["Does rest help? Is it more than<br/>what you did explains?"]
  rest_ --> think_["Weak, forgetful, no drive,<br/>not fresh after sleep?"]
  think_ --> stop_["What can you<br/>no longer do?"]
  stop_ --> other["Pale, short of breath, pain, not eating,<br/>thyroid, new pills?"]
  other --> mood_{"Sad or no joy,<br/>most days?"}
  mood_ -->|yes| dep_["Ask about<br/>depression"]
  mood_ -->|no| tool["Full questionnaire;<br/>plan exercise and rest"]
  click dep_ "/diagrams/low-mood-with-cancer"
  click other "/diagrams/cancer-pain-history"
```

Point at a box to see the recommendation behind it.

Other causes, and exercise as treatment, are general knowledge.
