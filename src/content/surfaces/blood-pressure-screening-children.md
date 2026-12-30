---
title: 'Blood pressure screening at ages 3 to 18'
license: uspstf
diagram:
  summary: 'Apply the limits of screening evidence and avoid labelling hypertension on the basis of one routine office reading.'
  topic: 'Children and adolescents'
  status: draft
  drafted: 2026-12-30
  conditions: [{ name: 'Hypertension' }]
  specialties: [General practice, Paediatrics]
  systems: [Cardiovascular system]
  stages: [Screening]
  patients: [Children, Adolescents]
  boxes:
    start: [uspstf-paediatric-bp-2020/scope]
    known: [uspstf-paediatric-bp-2020/scope]
    follow: [uspstf-paediatric-bp-2020/scope]
    evidence: [uspstf-paediatric-bp-2020/uncertain]
    how: [uspstf-paediatric-bp-2020/measure]
    avoid: [uspstf-paediatric-bp-2020/harm]
    check: [uspstf-paediatric-bp-2020/measure]
columns:
  - kind: text
    id: tx
    title: Diagram
    items:
      - { id: body, body: true, title: 'Blood pressure screening at ages 3 to 18' }
  - { kind: evidence, id: ev, title: Recommendations }
  - kind: anatomy
    id: an
    title: Anatomy
    items:
      - { id: arm, label: 'Upper arm (biceps)', select: ['TA98MAJORMUSCLE:A04.6.02.013'], view: front }
links:
  - { from: 'box:how', to: arm, type: shown-on-body }
---

```mermaid
flowchart TD
  start["Age 3 to 18"] --> known{"Hypertension<br/>already diagnosed?"}
  known -->|Yes| follow(["Continue hypertension care"])
  known -->|No| evidence["Benefit versus harm of routine<br/>screening remains unclear"]
  evidence -->|If measuring| how["Right upper arm, correctly sized<br/>cuff and stethoscope"]
  how -->|Isolated mild elevation| avoid["A single reading may be transient"]
  avoid --> check(["Check for persistent elevation<br/>across three separate visits"])
```

The visit schedule concerns routine office assessment. Severe elevations or symptoms require immediate clinical assessment. Adult blood pressure thresholds do not apply across childhood.
