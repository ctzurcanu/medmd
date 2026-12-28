---
title: 'Diabetes distress'
license: cc-by-4.0
diagram:
  summary: 'Worn out by diabetes: ask and help.'
  topic: Hormones
  anamnesis: Mental health questions
  status: draft
  drafted: 2026-12-27
  conditions: [{ name: 'Diabetes mellitus' }, { name: 'Psychological distress' }]
  specialties: [Endocrinology, Psychiatry]
  systems: [Endocrine system, Nervous system]
  stages: [Diagnosis, Treatment]
  patients: [Adults]
  boxes:
    start: [easd-dist-2026/talk]
    ask: [easd-dist-2026/tool]
    high: [easd-dist-2026/tool]
    again: [easd-dist-2026/talk]
    dep: none
    ment: none
    type: none
    one: [easd-dist-2026/psy, easd-dist-2026/eq, easd-dist-2026/cgm, easd-dist-2026/aid]
    two: [easd-dist-2026/t2, easd-dist-2026/peer]
    fu: [easd-dist-2026/tool]
columns:
  - kind: text
    id: tx
    title: Diagram
    items:
      - { id: body, body: true, title: 'Diabetes distress' }
  - { kind: evidence, id: ev, title: Recommendations }
links: []
---

```mermaid
flowchart TD
  start["At the visit: how heavy<br/>is diabetes for you now?"] --> ask["Short questionnaire, such as<br/>PAID or DDS"]
  ask --> high{"High<br/>score?"}
  high -->|no| again["Ask again<br/>every year"]
  high -->|yes| dep{"Signs of depression, eating disorder,<br/>thoughts of suicide?"}
  dep -->|yes| ment["Mental health<br/>care as well"]
  dep -->|no| type{"Type of<br/>diabetes?"}
  type -->|type 1| one["Psychological help or education;<br/>glucose sensor, perhaps automatic pump"]
  type -->|type 2| two["Psychological help, education<br/>or both"]
  one --> fu["Simpler goals together;<br/>questionnaire again"]
  two --> fu
```

Point at a box to see the recommendation behind it.

Names of questionnaires, the yearly question, depression and simpler goals are general knowledge.
