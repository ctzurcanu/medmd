---
title: 'Undescended testicle'
license: cc-by-4.0
diagram:
  summary: 'When to wait and when to operate.'
  topic: Children and adolescents
  status: draft
  drafted: 2026-12-28
  conditions: [{ name: 'Cryptorchidism' }]
  specialties: [Urology, Paediatrics]
  systems: [Reproductive system]
  stages: [Diagnosis, Treatment]
  patients: [Children]
  boxes:
    start: none
    both: [siams-2026/dsd]
    now: [siams-2026/dsd]
    age: [siams-2026/six]
    wait: [siams-2026/six]
    ref: [siams-2026/six, siams-2026/horm]
    slip: none
    yr: none
    late: none
columns:
  - kind: text
    id: tx
    title: Diagram
    items:
      - { id: body, body: true, title: 'Undescended testicle' }
  - { kind: evidence, id: ev, title: Recommendations }
links: []
---

```mermaid
flowchart TD
  start["Testicle not in the scrotum<br/>at birth"] --> both{"Neither can be felt, or<br/>opening of the penis low?"}
  both -->|yes| now["Hormones and salts now:<br/>specialist team"]
  both -->|no| age{"6 months<br/>or older?"}
  age -->|no| wait["Wait: many come<br/>down by themselves"]
  wait --> age
  age -->|yes| slip{"Can be pulled down<br/>and stays?"}
  slip -->|yes| yr["Sliding testicle: check<br/>every year"]
  slip -->|no| ref["Surgeon: operation at 6–12 months;<br/>no hormones, no ultrasound needed"]
  ref --> late["Later: examine oneself from puberty;<br/>sudden pain is an emergency"]
```

Point at a box to see the recommendation behind it.

The urgent case, the sliding testicle, ultrasound and self-examination are general knowledge.
