---
title: 'Late contraceptive injection'
license: cdc-public-domain
diagram:
  summary: 'Counted from the last injection.'
  topic: Sexual health
  status: draft
  drafted: 2026-12-27
  conditions: [{ name: 'Contraception' }]
  specialties: [Gynaecology, General practice]
  systems: [Reproductive system]
  stages: [Prevention]
  patients: [Women]
  boxes:
    start: [cdc-spr-dmpa-2024/int]
    wk: [cdc-spr-dmpa-2024/int, cdc-spr-dmpa-2024/two, cdc-spr-dmpa-2024/late]
    give: [cdc-spr-dmpa-2024/int, cdc-spr-dmpa-2024/two]
    preg: [cdc-spr-dmpa-2024/late]
    go: [cdc-spr-dmpa-2024/late]
    test: [cdc-spr-notpreg-2024/unc]
columns:
  - kind: text
    id: tx
    title: Diagram
    items:
      - { id: body, body: true, title: 'Late contraceptive injection' }
  - { kind: evidence, id: ev, title: Recommendations }
links: []
---

```mermaid
flowchart TD
  start["Due for a repeat<br/>DMPA injection"] --> wk{"Weeks since<br/>the last one?"}
  wk -->|up to 15| give["Give it; no extra<br/>protection"]
  wk -->|over 15| preg{"Reasonably certain<br/>not pregnant?"}
  preg -->|yes| go["Give it; condoms<br/>for 7 days"]
  preg -->|no| test["Not certain, even with<br/>a negative test: use<br/>another method for now"]
```

Point at a box to see the recommendation behind it.

The usual interval is 13 weeks. See [ruling out pregnancy](../ruling-out-pregnancy/).
