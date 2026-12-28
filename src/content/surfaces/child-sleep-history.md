---
title: 'A child who does not fall asleep: what to ask'
license: cc-by-4.0
diagram:
  summary: 'The evening, the bed, the parents.'
  topic: Children and adolescents
  anamnesis: Children and adolescents
  status: draft
  drafted: 2026-12-28
  conditions: [{ name: 'Sleep initiation and maintenance disorders' }]
  specialties: [Paediatrics]
  systems: [Nervous system]
  stages: [Diagnosis]
  patients: [Children]
  boxes:
    start: [eu-sleep-2024/eval]
    dia: [eu-sleep-2024/dia]
    oth: [eu-sleep-2024/oth]
    spec: [eu-sleep-2024/oth]
    ill: [eu-sleep-2024/ill]
    tr: [eu-sleep-2024/ill]
    eve: [eu-sleep-2024/eval, eu-sleep-2024/hyg]
    par: [eu-sleep-2024/eval]
    hyg: [eu-sleep-2024/hyg]
    ok: none
    beh: [eu-sleep-2024/beh, eu-sleep-2024/mel]
columns:
  - kind: text
    id: tx
    title: Diagram
    items:
      - { id: body, body: true, title: 'A child who does not fall asleep: what to ask' }
  - { kind: evidence, id: ev, title: Recommendations }
links: []
---

```mermaid
flowchart TD
  start["Since when, how long until asleep,<br/>how often awake, tired by day?"] --> dia["Diary for<br/>2 weeks"]
  dia --> oth{"Snores, stops breathing,<br/>legs not still?"}
  oth -->|yes| spec["Sleep<br/>specialist"]
  oth -->|no| ill{"Itching, pain, ears, reflux,<br/>fears, ADHD, medicines?"}
  ill -->|yes| tr["Treat<br/>this first"]
  ill -->|no| eve["The evening: naps, supper, screens,<br/>light, bedtime, own bed?"]
  eve --> par["Do you stay until the child sleeps?<br/>What do you do at night?"]
  par --> hyg["Same time, same quiet routine,<br/>no screens 1–2 hours before"]
  hyg --> ok{"Better after<br/>some weeks?"}
  ok -->|no| beh["Behavioural therapy; melatonin only<br/>with a doctor"]
```

Point at a box to see the recommendation behind it.

Itching, fears, ADHD and medicines as causes are general knowledge.
