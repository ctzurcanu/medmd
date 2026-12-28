---
title: 'After flight and war: how to ask'
license: ogl-3.0
diagram:
  summary: 'Today first, then the past, never forced.'
  topic: Mental health and substance use
  anamnesis: Mental health questions
  status: draft
  drafted: 2026-12-28
  conditions: [{ name: 'Refugees' }, { name: 'Stress disorders, post-traumatic' }]
  specialties: [Psychiatry, General practice]
  systems: [Nervous system]
  stages: [Diagnosis, Screening]
  patients: [Adults, Children]
  boxes:
    start: [ohid-mh-migrant-2022/tool]
    now_: [ohid-mh-migrant-2022/now]
    body_: [ohid-mh-migrant-2022/body]
    hist_: [ohid-mh-migrant-2022/hist]
    may: [ohid-mh-migrant-2022/tra]
    sign_: [ohid-mh-migrant-2022/sign]
    kids: [ohid-mh-migrant-2022/child]
    long_: [ohid-mh-migrant-2022/tool]
    die: none
    em: none
    prac: none
columns:
  - kind: text
    id: tx
    title: Diagram
    items:
      - { id: body, body: true, title: 'After flight and war: how to ask' }
  - { kind: evidence, id: ev, title: Recommendations }
links: []
---

```mermaid
flowchart TD
  start["Trained interpreter,<br/>no relatives, time"] --> now_["What is hardest now: papers,<br/>money, housing, family?"]
  now_ --> body_["Sleep, appetite, headache,<br/>pain in the body?"]
  body_ --> hist_["Mental illness, fits, alcohol<br/>or drugs before?"]
  hist_ --> die{"Do you think<br/>of dying?"}
  die -->|yes| em["Crisis help<br/>today"]
  die -->|no| may["Many people lived through terrible things.<br/>You need not tell me. Did you?"]
  may --> sign_{"Nightmares, always on guard, avoids,<br/>numb, more than a month?"}
  sign_ -->|yes| long_["Short questionnaire, then<br/>trauma therapy"]
  sign_ -->|no| kids["Children: wet the bed,<br/>withdrawn, wild?"]
  long_ --> kids
  kids --> prac["Help with today’s worries<br/>is treatment too"]
  click long_ "/diagrams/trauma-questions"
  click em "/diagrams/suicide-questions"
```

Point at a box to see the recommendation behind it.

The wording, the question about dying at this place and the last box are general knowledge.
