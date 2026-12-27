---
title: 'Reading syphilis tests'
license: cc-by-nc-sa-4.0
diagram:
  summary: 'Two tests, sometimes three.'
  topic: Sexual health
  status: draft
  drafted: 2026-12-27
  conditions: [{ name: 'Syphilis' }]
  specialties: [Infectious diseases, General practice]
  systems: [Reproductive system, Blood]
  stages: [Diagnosis]
  patients: [Adults]
  boxes:
    start: [br-ist/a]
    t1: [br-ist/a]
    neg: [br-ist/a]
    t2: [br-ist/a]
    old: [br-ist/b]
    sc: [br-ist/b]
    tr: [br-ist/b]
    t3: [br-ist/c]
    fal: [br-ist/c]
    early: [br-ist/c]
columns:
  - kind: text
    id: tx
    title: Diagram
    items:
      - { id: body, body: true, title: 'Reading syphilis tests' }
  - { kind: evidence, id: ev, title: Recommendations }
links: []
---

```mermaid
flowchart TD
  start["Syphilis possible"] --> t1{"Treponemal<br/>test?"}
  t1 -->|negative| neg["No syphilis; repeat after a<br/>recent risk"]
  t1 -->|positive| t2{"VDRL or RPR?"}
  t2 -->|positive| old{"Treated before, and<br/>level low and steady?"}
  old -->|yes| sc["Scar in the blood:<br/>follow"]
  old -->|no| tr["Syphilis: find the stage,<br/>treat, report"]
  t2 -->|negative| t3{"Another treponemal<br/>test?"}
  t3 -->|negative| fal["First test was<br/>false"]
  t3 -->|positive| early["Very early, late or<br/>treated syphilis"]
```

Point at a box to see the recommendation behind it.

Repeating the test after a recent risk is general knowledge. For treatment see [syphilis](../syphilis-treatment/).
