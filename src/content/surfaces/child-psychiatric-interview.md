---
title: 'Talking with a child about feelings and behaviour'
license: cc-by-nc-sa-4.0
diagram:
  summary: 'Parents, child, school: three stories.'
  topic: Mental health and substance use
  anamnesis: Children and adolescents
  status: draft
  drafted: 2026-12-28
  conditions: [{ name: 'Child behavior disorders' }, { name: 'Interview, psychological' }]
  specialties: [Psychiatry, Paediatrics]
  systems: [Nervous system]
  stages: [Diagnosis]
  patients: [Children, Adolescents]
  boxes:
    start: [ips-child-2019/conf]
    age: [ips-child-2019/play, ips-child-2019/ado]
    small: [ips-child-2019/play]
    teen: [ips-child-2019/ado, ips-child-2019/neut]
    par: [ips-child-2019/dev]
    home: [ips-child-2019/func]
    sch: [ips-child-2019/school]
    safe: [ips-child-2019/alone]
    now: none
    str: [ips-child-2019/str]
    put: [ips-child-2019/diff]
columns:
  - kind: text
    id: tx
    title: Diagram
    items:
      - { id: body, body: true, title: 'Talking with a child about feelings and behaviour' }
  - { kind: evidence, id: ev, title: Recommendations }
links: []
---

```mermaid
flowchart TD
  start["Say why we meet, and what<br/>I must not keep secret"] --> age{"How old?"}
  age -->|small child| small["Play and watch;<br/>parents in the room"]
  age -->|"older child, teenager"| teen["Alone: school, music, friends<br/>first; then the worry"]
  small --> par["Parents: pregnancy, birth, first steps<br/>and words, character"]
  teen --> par
  par --> home["Since when? How is it at home, with<br/>friends, at play, in sleep?"]
  home --> sch["School report,<br/>teachers"]
  sch --> safe{"Violence, abuse, self-harm,<br/>drugs, bullying?"}
  safe -->|yes| now["Protect today; tell<br/>the child each step"]
  safe -->|no| str["What is the child<br/>good at?"]
  now --> str
  str --> put["Compare the stories: they<br/>may differ"]
```

Point at a box to see the recommendation behind it.

The list of dangers and what to do then are general knowledge.
