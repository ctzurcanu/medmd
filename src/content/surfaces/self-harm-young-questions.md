---
title: 'A young person who may harm themselves: five questions'
license: cc-by-nc-sa-4.0
diagram:
  summary: 'Ask alone, calmly, directly.'
  topic: Mental health and substance use
  anamnesis: Children and adolescents
  status: draft
  drafted: 2026-12-28
  conditions: [{ name: 'Self-injurious behavior' }, { name: 'Suicide' }]
  specialties: [Psychiatry, Paediatrics, Emergency medicine]
  systems: [Nervous system]
  stages: [Diagnosis]
  patients: [Children, Adolescents]
  boxes:
    start: none
    q1: [ips-childem-2023/q1]
    ok: none
    q2: [ips-childem-2023/q2]
    q3: [ips-childem-2023/q3]
    q4: [ips-childem-2023/q4]
    q5: [ips-childem-2023/q5]
    high: [ips-childem-2023/q2, ips-childem-2023/q3]
    em: none
    plan: [ips-childem-2023/q5]
columns:
  - kind: text
    id: tx
    title: Diagram
    items:
      - { id: body, body: true, title: 'A young person who may harm themselves: five questions' }
  - { kind: evidence, id: ev, title: Recommendations }
links: []
---

```mermaid
flowchart TD
  start["Alone with the young person;<br/>say what cannot stay secret"] --> q1{"Have you had thoughts of<br/>harming yourself?"}
  q1 -->|no| ok["Leave the door open:<br/>you can tell me later"]
  q1 -->|yes| q2["Do you have a<br/>plan how?"]
  q2 --> q3["Have you prepared<br/>anything for it?"]
  q3 --> q4["Have you hurt yourself<br/>before? When, how?"]
  q4 --> q5["Who or what keeps<br/>you from doing it?"]
  q5 --> high{"Plan, preparation, or<br/>nothing that holds?"}
  high -->|yes| em["Not alone for a minute;<br/>emergency assessment"]
  high -->|no| plan["Safety plan with the parents; lock away<br/>medicines, blades, weapons; seen soon"]
```

Point at a box to see the recommendation behind it.

What to do with the answers is general knowledge. In danger now: call the emergency number of your country.
