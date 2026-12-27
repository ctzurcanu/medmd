---
title: 'Which precautions in hospital?'
license: cc-by-4.0
diagram:
  summary: 'Contact, droplet or airborne, on top of the basics.'
  topic: Infections
  status: draft
  drafted: 2026-12-27
  conditions: [{ name: 'Healthcare-associated infection' }]
  specialties: [Infection control, Infectious diseases]
  systems: [Immune system]
  stages: [Prevention]
  patients: [Adults, Children]
  boxes:
    start: [nhmrc-infection-2019/std]
    how: [nhmrc-infection-2019/con, nhmrc-infection-2019/dro, nhmrc-infection-2019/air]
    std: [nhmrc-infection-2019/std]
    con: [nhmrc-infection-2019/con]
    dro: [nhmrc-infection-2019/dro]
    air: [nhmrc-infection-2019/air]
    hand: [nhmrc-infection-2019/hh]
columns:
  - kind: text
    id: tx
    title: Diagram
    items:
      - { id: body, body: true, title: 'Which precautions in hospital?' }
  - { kind: evidence, id: ev, title: Recommendations }
links: []
---

```mermaid
flowchart TD
  start["Every patient: standard<br/>precautions"] --> how{"Infection that spreads how?"}
  how -->|none known| std["Standard precautions<br/>are enough"]
  how -->|touch| con["Gloves, gown,<br/>own equipment"]
  how -->|droplets| dro["Surgical mask,<br/>single room"]
  how -->|air| air["Fitted P2 respirator, negative<br/>pressure room"]
  con --> hand["Clean hands before<br/>and after"]
  dro --> hand
  air --> hand
  std --> hand
```

Point at a box to see the recommendation behind it.

Some infections need more than one kind. How to clean hands is in [hand hygiene](../hand-hygiene/).
