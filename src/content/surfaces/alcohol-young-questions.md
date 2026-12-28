---
title: 'Alcohol: asking a child or teenager'
license: us-government-work
diagram:
  summary: 'Two questions: friends and yourself.'
  topic: Mental health and substance use
  anamnesis: Children and adolescents
  status: draft
  drafted: 2026-12-28
  conditions: [{ name: 'Underage drinking' }]
  specialties: [Paediatrics, General practice]
  systems: [Nervous system]
  stages: [Screening]
  patients: [Children, Adolescents]
  boxes:
    start: [niaaa-youth-2021/alone]
    age: [niaaa-youth-2021/fr, niaaa-youth-2021/self]
    fr: [niaaa-youth-2021/fr]
    me: [niaaa-youth-2021/self]
    dr: none
    no: [niaaa-youth-2021/no]
    days: [niaaa-youth-2021/mod, niaaa-youth-2021/high]
    lo: [niaaa-youth-2021/brief]
    hi: [niaaa-youth-2021/ref]
    car: [niaaa-youth-2021/car]
    fu: [niaaa-youth-2021/fu]
columns:
  - kind: text
    id: tx
    title: Diagram
    items:
      - { id: body, body: true, title: 'Alcohol: asking a child or teenager' }
  - { kind: evidence, id: ev, title: Recommendations }
links: []
---

```mermaid
flowchart TD
  start["Without<br/>parents"] --> age{"Age?"}
  age -->|"9–14"| fr["Do your friends drink?<br/>And you?"]
  age -->|"14–18"| me["On how many days last year did you<br/>drink more than a sip? Friends?"]
  fr --> dr{"Drinks?"}
  me --> dr
  dr -->|no| no["Praise; agree on what<br/>to do when friends drink"]
  dr -->|yes| days{"Days in the past year: 12–15 y from 6, 16 y<br/>from 12, 17 y from 24, 18 y from 52?"}
  days -->|less| lo["Clear advice to stop,<br/>and why"]
  days -->|that many| hi["Motivational talk;<br/>think of referral"]
  lo --> car["Drives or rides with someone who drank?<br/>Agree on another way home"]
  hi --> car
  car --> fu["See again within<br/>a month"]
```

Point at a box to see the recommendation behind it.

At 11 or younger any drinking at all is the highest risk.
