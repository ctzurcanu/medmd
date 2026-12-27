---
title: 'Attention deficit hyperactivity disorder'
license: cc-by-4.0
diagram:
  summary: 'Support first, then medicine when needed.'
  topic: Mental health and substance use
  status: draft
  drafted: 2026-12-27
  conditions: [{ name: 'ADHD' }]
  specialties: [Psychiatry, Paediatrics, General practice]
  systems: [Nervous system]
  stages: [Treatment]
  patients: [Children, Adolescents, Adults]
  boxes:
    start: none
    age: [aadpa-2023/par, aadpa-2023/cbt]
    par: [aadpa-2023/par]
    cbt: [aadpa-2023/cbt]
    need: none
    stim: [aadpa-2023/sec]
    ok: [aadpa-2023/sec]
    two: [aadpa-2023/sec]
    go: [aadpa-2023/rem]
    none: none
columns:
  - kind: text
    id: tx
    title: Diagram
    items:
      - { id: body, body: true, title: 'Attention deficit hyperactivity disorder' }
  - { kind: evidence, id: ev, title: Recommendations }
  - kind: anatomy
    id: an
    title: Anatomy
    items:
      - { id: brain, label: Brain, latin: 'encephalon', select: ['ZA:collection:Brain'], view: side }
links:
  - { from: 'box:start', to: brain, type: shown-on-body }
---

```mermaid
flowchart TD
  start["ADHD diagnosed by<br/>a trained clinician"] --> age{"Age?"}
  age -->|child| par["Training for parents;<br/>help at school"]
  age -->|adolescent, adult| cbt["Cognitive behavioural<br/>therapy"]
  par --> need{"Still a clear burden?"}
  cbt --> need
  need -->|no| none["Review regularly"]
  need -->|yes| stim["Stimulant medicine"]
  stim --> ok{"Works and<br/>tolerated?"}
  ok -->|yes| go["Continue; reminders<br/>for medicine"]
  ok -->|no| two["Atomoxetine<br/>or guanfacine"]
```

Point at a box to see the recommendation behind it.

Medicine and other support can go side by side. In children under 5 a specialist decides about medicine; that is general knowledge.
