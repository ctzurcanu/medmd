---
title: 'Asking about suicide'
license: us-government-work
diagram:
  summary: 'Asking does not put the idea into a person''s head.'
  topic: Mental health and substance use
  anamnesis: Mental health questions
  status: draft
  drafted: 2026-12-28
  conditions: [{ name: 'Suicide' }]
  specialties: [Psychiatry, General practice, Emergency medicine]
  systems: [Nervous system]
  stages: [Diagnosis]
  patients: [Adults]
  boxes:
    start: [nimh-bssa/praise]
    now: [nimh-bssa/now]
    urg: [nimh-bssa/now]
    freq: [nimh-bssa/freq]
    plan: [nimh-bssa/plan]
    past: [nimh-bssa/past]
    sym: [nimh-bssa/sym, nimh-bssa/sup]
    lvl: [nimh-bssa/disp]
    em: [nimh-bssa/disp]
    ref: [nimh-bssa/safe, nimh-bssa/disp]
    fu: [nimh-bssa/safe, nimh-bssa/disp]
    tel: [nimh-bssa/disp]
columns:
  - kind: text
    id: tx
    title: Diagram
    items:
      - { id: body, body: true, title: 'Asking about suicide' }
  - { kind: evidence, id: ev, title: Recommendations }
links: []
---

```mermaid
flowchart TD
  start["Alone, calm: thank you<br/>for telling me"] --> now{"Are you thinking of<br/>killing yourself now?"}
  now -->|yes| urg["Stay with the person;<br/>emergency assessment"]
  now -->|no| freq["How often in the past<br/>weeks? When last?"]
  freq --> plan["Have you thought how?<br/>Do you have it at home?"]
  plan --> past["Have you ever tried?<br/>When, how, what then?"]
  past --> sym["Hopeless, sleepless, drinking?<br/>Who helps, what keeps you alive?"]
  sym --> lvl{"How great is<br/>the danger?"}
  lvl -->|"plan, means, intent"| em["Emergency psychiatric<br/>assessment"]
  lvl -->|in between| ref["Safety plan, means out of reach,<br/>specialist within 72 hours"]
  lvl -->|low| fu["Safety plan,<br/>follow-up"]
  ref --> tel["Contact within<br/>48 hours"]
  fu --> tel
  click em "/diagrams/suicide-risk"
```

Point at a box to see the recommendation behind it.

In danger now: call the emergency number of your country. The sentence that asking does no harm is general knowledge.
