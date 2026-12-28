---
title: 'A child fainted: what to ask'
license: cc-by-nc-4.0
diagram:
  summary: 'Position, activity, warning, movements, afterwards.'
  topic: Children and adolescents
  anamnesis: Children and adolescents
  status: draft
  drafted: 2026-12-28
  conditions: [{ name: 'Syncope' }]
  specialties: [Paediatrics, Cardiology]
  systems: [Cardiovascular system, Nervous system]
  stages: [Diagnosis]
  patients: [Children, Adolescents]
  boxes:
    start: [kr-syncope-hist-2023/pos]
    act: [kr-syncope-hist-2023/mid]
    heart: [kr-syncope-hist-2023/mid, kr-syncope-hist-2023/pal]
    warn: [kr-syncope-hist-2023/pal]
    stand: [kr-syncope-hist-2023/iOH, kr-syncope-hist-2023/trig, kr-syncope-hist-2023/pro]
    ini: [kr-syncope-hist-2023/iOH]
    vas: [kr-syncope-hist-2023/trig]
    mov: [kr-syncope-hist-2023/jerk, kr-syncope-hist-2023/inc]
    seiz: [kr-syncope-hist-2023/conf]
    end1: none
columns:
  - kind: text
    id: tx
    title: Diagram
    items:
      - { id: body, body: true, title: 'A child fainted: what to ask' }
  - { kind: evidence, id: ev, title: Recommendations }
  - kind: anatomy
    id: an
    title: Anatomy
    items:
      - { id: heart, label: Heart, latin: 'cor', select: ['TA98HEART:male:whole'] }
links:
  - { from: 'box:heart', to: heart, type: shown-on-body }
---

```mermaid
flowchart TD
  start["Child and witness: which position,<br/>what was going on?"] --> act{"In the middle of<br/>running or swimming?"}
  act -->|yes| heart["Suspect the heart: ECG now,<br/>no sport, heart specialist"]
  act -->|"no, or just after"| warn{"Heart racing before, no warning at all,<br/>sudden death in the family?"}
  warn -->|yes| heart
  warn -->|no| mov{"Stiff before falling, long jerks, bitten<br/>tongue, confused for long after?"}
  mov -->|yes| seiz["Think of<br/>a seizure"]
  mov -->|"no; short jerks or wet pants are possible"| stand{"When?"}
  stand -->|seconds after standing up| ini["Pressure drops for a moment:<br/>get up slowly"]
  stand -->|"long standing, pain, fear, heat"| vas["Common<br/>faint"]
  ini --> end1["ECG once, blood pressure<br/>lying and standing"]
  vas --> end1
  click end1 "/diagrams/fainting-children"
```

Point at a box to see the recommendation behind it.

The bitten tongue, the advice and the ECG for all are general knowledge.
