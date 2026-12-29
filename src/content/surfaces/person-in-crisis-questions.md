---
title: 'A person in crisis: what to ask'
license: cc-by-nc-sa-4.0
diagram:
  summary: 'Danger first, then what happened, then who helps.'
  topic: Mental health and substance use
  anamnesis: Mental health questions
  status: draft
  drafted: 2026-12-29
  conditions: [{ name: 'Crisis intervention' }, { name: 'Stress, psychological' }]
  specialties: [Psychiatry, Emergency medicine, General practice]
  systems: [Nervous system]
  stages: [Diagnosis]
  patients: [Adults]
  boxes:
    danger: [ips-crisis-2023/first]
    event_: [ips-crisis-2023/event]
    feel_: [ips-crisis-2023/react]
    think_: [ips-crisis-2023/react]
    do_: [ips-crisis-2023/react]
    cope_: [ips-crisis-2023/cope]
    vuln_: [ips-crisis-2023/vuln]
    sup_: [ips-crisis-2023/sup]
    plan_: [ips-crisis-2023/plan]
    em: none
columns:
  - kind: text
    id: tx
    title: Diagram
    items:
      - { id: body, body: true, title: 'A person in crisis: what to ask' }
  - { kind: evidence, id: ev, title: Recommendations }
links: []
---

```mermaid
flowchart TD
  danger{"Hurt, has taken something,<br/>or wants to die or harm others?"} -->|yes| em["Medical help and<br/>safety first"]
  danger -->|no| event_["What happened?<br/>Why today?"]
  em --> event_
  event_ --> feel_["What do you feel most: anger,<br/>fear, sadness?"]
  feel_ --> think_["What does it mean for you:<br/>a threat, a loss, a wrong?"]
  think_ --> do_["What have you done since?<br/>Eaten, slept, gone out?"]
  do_ --> cope_["What helped you in<br/>earlier hard times?"]
  cope_ --> vuln_["Illness, disability, earlier<br/>hurt, alone?"]
  vuln_ --> sup_["Who can be with<br/>you tonight?"]
  sup_ --> plan_["One or two small steps;<br/>meet again in days"]
  click danger "/diagrams/suicide-questions"
  click em "/diagrams/substance-taken-history"
```

Point at a box to see the recommendation behind it.

The wording of the questions is general knowledge.
