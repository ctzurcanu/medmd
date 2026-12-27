---
title: 'Kawasaki disease'
license: cc-by-4.0
diagram:
  summary: 'Immunoglobulin in time, and what to do if the fever returns.'
  topic: Children and adolescents
  status: draft
  drafted: 2026-12-27
  conditions: [{ name: 'Kawasaki disease' }]
  specialties: [Paediatrics, Cardiology]
  systems: [Cardiovascular system]
  stages: [Diagnosis, Treatment, Follow-up]
  patients: [Children]
  boxes:
    start: [sip-kawasaki-2021/sus]
    dx: [sip-kawasaki-2021/dx]
    risk: none
    std: [sip-kawasaki-2021/ivig, sip-kawasaki-2021/asa]
    hi: [sip-kawasaki-2021/hi]
    fev: [sip-kawasaki-2021/res]
    two: [sip-kawasaki-2021/res]
    inf: [sip-kawasaki-2021/inf]
    fu: [sip-kawasaki-2021/fu]
columns:
  - kind: text
    id: tx
    title: Diagram
    items:
      - { id: body, body: true, title: 'Kawasaki disease' }
  - { kind: evidence, id: ev, title: Recommendations }
  - kind: anatomy
    id: an
    title: Anatomy
    items:
      - { id: heart, label: Heart, latin: 'cor', select: ['TA98HEART:male:whole'] }
links:
  - { from: 'box:fu', to: heart, type: shown-on-body }
---

```mermaid
flowchart TD
  start["Child with fever for<br/>5 days or more"] --> dx["Look for the 5 signs;<br/>admit if suspected"]
  dx --> risk{"High risk?"}
  risk -->|no| std["Immunoglobulin 2 g/kg<br/>+ aspirin"]
  risk -->|yes| hi["Also methylprednisolone,<br/>low-dose aspirin"]
  std --> fev{"Fever after 36<br/>to 48 hours?"}
  hi --> fev
  fev -->|no| fu["Low-dose aspirin 6 to 8 weeks;<br/>heart ultrasound"]
  fev -->|yes| two["Second immunoglobulin, then<br/>methylprednisolone"]
  two -->|still fever| inf["Infliximab"]
```

Point at a box to see the recommendation behind it.

The five signs are red eyes, changes of lips and mouth, changes of hands and feet, rash and a swollen neck gland. Some children have only a few of them.
