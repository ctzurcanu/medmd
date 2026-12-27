---
title: 'Plague'
license: cdc-public-domain
diagram:
  summary: 'Antibiotics on suspicion, and for close contacts.'
  topic: Infections
  status: draft
  drafted: 2026-12-27
  conditions: [{ name: 'Plague' }]
  specialties: [Infectious diseases, Emergency medicine]
  systems: [Immune system]
  stages: [Treatment]
  patients: [Adults, Children, Pregnant women]
  boxes:
    start: [cdc-plague-2024/now]
    now: [cdc-plague-2024/now]
    preg: [cdc-plague-2024/preg]
    pg: [cdc-plague-2024/preg]
    form: [cdc-plague-2024/pn, cdc-plague-2024/bu]
    pn: [cdc-plague-2024/pn]
    bu: [cdc-plague-2024/bu]
    dur: [cdc-plague-2024/dur]
    pep: [cdc-plague-2024/pep]
columns:
  - kind: text
    id: tx
    title: Diagram
    items:
      - { id: body, body: true, title: 'Plague' }
  - { kind: evidence, id: ev, title: Recommendations }
links: []
---

```mermaid
flowchart TD
  start["Suspected plague"] --> now["Antibiotics at once;<br/>tell the health service"]
  now --> preg{"Pregnant?"}
  preg -->|yes| pg["Gentamicin with<br/>a fluoroquinolone"]
  preg -->|no| form{"Lung or blood<br/>infection?"}
  form -->|yes| pn["Fluoroquinolone, gentamicin<br/>or streptomycin"]
  form -->|no| bu["The same, or<br/>doxycycline"]
  pg --> dur["10–14 days"]
  pn --> dur
  bu --> dur
  dur --> pep["Close contacts:<br/>one drug for 7 days"]
```

Point at a box to see the recommendation behind it.

Doses are on the CDC page.
