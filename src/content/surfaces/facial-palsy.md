---
title: 'Facial palsy (Bell’s palsy)'
license: cc-by-nc-4.0
diagram:
  summary: 'One side of the face hangs.'
  topic: Brain and nerves
  status: draft
  drafted: 2026-12-28
  conditions: [{ name: 'Bell palsy' }]
  specialties: [General practice, Otorhinolaryngology, Neurology]
  systems: [Nervous system]
  stages: [Diagnosis, Treatment]
  patients: [Adults]
  boxes:
    start: [kr-facial-2026/hb]
    fore: none
    stroke: none
    oth: none
    look: none
    ster: [kr-facial-2026/ster, kr-facial-2026/dose, kr-facial-2026/care]
    eye: [kr-facial-2026/eye]
    full: [kr-facial-2026/hb]
    test: [kr-facial-2026/enog, kr-facial-2026/dec]
    good: none
    fu: none
columns:
  - kind: text
    id: tx
    title: Diagram
    items:
      - { id: body, body: true, title: 'Facial palsy (Bell’s palsy)' }
  - { kind: evidence, id: ev, title: Recommendations }
links: []
---

```mermaid
flowchart TD
  start["One side of the face weak<br/>since hours or days"] --> fore{"Can the forehead move, or<br/>arm, leg, speech affected?"}
  fore -->|yes| stroke["Think of stroke:<br/>emergency"]
  fore -->|no| oth{"Blisters at the ear, tick, ear infection,<br/>lump, or slow beginning?"}
  oth -->|yes| look["Look for that<br/>cause today"]
  oth -->|no| ster["Prednisolone within 72 hours; add<br/>an antiviral only if severe"]
  ster --> eye["Eye: drops by day,<br/>ointment and tape by night"]
  eye --> full{"No movement<br/>at all?"}
  full -->|yes| test["Nerve test within 2 weeks;<br/>ENT specialist"]
  full -->|no| good["Most recover<br/>in weeks to months"]
  test --> fu["No recovery after 3 months:<br/>MRI, specialist"]
  good --> fu
```

Point at a box to see the recommendation behind it.

The first two questions, eye care and the last boxes are general knowledge.
