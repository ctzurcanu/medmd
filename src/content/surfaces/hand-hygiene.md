---
title: 'Hand hygiene in health care'
license: cc-by-4.0
diagram:
  summary: 'When, and with what.'
  topic: Infections
  status: draft
  drafted: 2026-12-27
  conditions: [{ name: 'Healthcare-associated infection' }]
  specialties: [Infection control, Infectious diseases]
  systems: [Immune system, Skin]
  stages: [Prevention]
  patients: [Adults, Children]
  boxes:
    start: [nhmrc-infection-2019/hh]
    dirty: [nhmrc-infection-2019/rub]
    soap: [nhmrc-infection-2019/rub]
    cd: [nhmrc-infection-2019/cd]
    soap2: [nhmrc-infection-2019/cd]
    rub: [nhmrc-infection-2019/rub]
columns:
  - kind: text
    id: tx
    title: Diagram
    items:
      - { id: body, body: true, title: 'Hand hygiene in health care' }
  - { kind: evidence, id: ev, title: Recommendations }
links: []
---

```mermaid
flowchart TD
  start["One of the five<br/>moments"] --> dirty{"Hands visibly<br/>dirty?"}
  dirty -->|yes| soap["Soap and water"]
  dirty -->|no| cd{"C. difficile, and no gloves<br/>or torn gloves?"}
  cd -->|yes| soap2["Soap and water, then<br/>a single-use towel"]
  cd -->|no| rub["Alcohol<br/>hand rub"]
```

Point at a box to see the recommendation behind it.

The five moments:

- before touching a patient
- before a procedure
- after a procedure or contact with body fluid
- after touching a patient
- after touching the surroundings of a patient
