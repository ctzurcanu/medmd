---
title: 'Preventing clots in hospital'
license: za-ndoh
diagram:
  summary: 'Who needs what, on the ward and after surgery.'
  topic: Blood
  status: draft
  drafted: 2026-12-27
  conditions: [{ name: 'Venous thromboembolism' }]
  specialties: [Haematology, Internal medicine, Surgery]
  systems: [Cardiovascular system]
  stages: [Prevention]
  patients: [Adults]
  boxes:
    start: none
    bl: none
    mech: none
    why: [za-blood/v1, za-blood/v2, za-blood/v3]
    med: [za-blood/v1]
    hip: [za-blood/v2]
    sur: [za-blood/v3]
columns:
  - kind: text
    id: tx
    title: Diagram
    items:
      - { id: body, body: true, title: 'Preventing clots in hospital' }
  - { kind: evidence, id: ev, title: Recommendations }
links: []
---

```mermaid
flowchart TD
  start["Admitted to hospital"] --> bl{"High risk of<br/>bleeding?"}
  bl -->|yes| mech["Compression devices;<br/>walk early"]
  bl -->|no| why{"Why admitted?"}
  why -->|illness, high clot risk| med["Rivaroxaban 10 mg,<br/>or enoxaparin"]
  why -->|hip or knee<br/>replacement| hip["Rivaroxaban, then aspirin:<br/>14 days knee, about 5 weeks hip"]
  why -->|other major surgery| sur["Enoxaparin<br/>40 mg a day"]
```

Point at a box to see the recommendation behind it.

Doses change with weak kidneys. The bleeding branch is general knowledge.
