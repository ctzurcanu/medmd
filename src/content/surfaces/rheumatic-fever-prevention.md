---
title: 'Rheumatic fever: preventing the next attack'
license: za-ndoh
diagram:
  summary: 'Penicillin for years.'
  topic: Heart and circulation
  status: draft
  drafted: 2026-12-27
  conditions: [{ name: 'Rheumatic fever' }, { name: 'Rheumatic heart disease' }]
  specialties: [Cardiology, General practice, Paediatrics]
  systems: [Cardiovascular system, Musculoskeletal system]
  stages: [Treatment, Prevention]
  patients: [Adults, Adolescents]
  boxes:
    start: [za-cardio/rf1]
    val: [za-cardio/rf3]
    life: [za-cardio/rf3]
    ten: [za-cardio/rf3]
    how: [za-cardio/rf2]
columns:
  - kind: text
    id: tx
    title: Diagram
    items:
      - { id: body, body: true, title: 'Rheumatic fever: preventing the next attack' }
  - { kind: evidence, id: ev, title: Recommendations }
  - kind: anatomy
    id: an
    title: Anatomy
    items:
      - { id: heart, label: Heart, latin: 'cor', select: ['TA98HEART:male:whole'] }
links:
  - { from: 'box:val', to: heart, type: shown-on-body }
---

```mermaid
flowchart TD
  start["Rheumatic fever:<br/>penicillin, ibuprofen"] --> val{"Lasting valve<br/>disease?"}
  val -->|yes| life["Prevention for life"]
  val -->|no| ten["10 years or until age 21,<br/>whichever is longer"]
  life --> how["Benzathine penicillin injection<br/>every 3–4 weeks"]
  ten --> how
```

Point at a box to see the recommendation behind it.

Penicillin tablets every day are second best. With penicillin allergy another antibiotic is used.
