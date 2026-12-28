---
title: 'Could PrEP be right for you?'
license: cdc-public-domain
diagram:
  summary: 'Questions for everyone, not only for those who ask.'
  topic: Infections
  anamnesis: Sexual and reproductive history
  status: draft
  drafted: 2026-12-28
  conditions: [{ name: 'Pre-exposure prophylaxis' }, { name: 'HIV infections' }]
  specialties: [General practice, Infectious diseases]
  systems: [Immune system]
  stages: [Screening, Prevention]
  patients: [Adults, Adolescents]
  boxes:
    start: [cdc-prep-2026/ask]
    part: [cdc-prep-2026/sex]
    need: [cdc-prep-2026/inj, cdc-prep-2026/sex]
    hot: [cdc-prep-2026/acute]
    fresh: [cdc-prep-2026/acute]
    tst: [cdc-prep-2026/tests]
    body: [cdc-prep-2026/wt]
    tell: none
    pep: none
    rna: none
    choose: none
columns:
  - kind: text
    id: tx
    title: Diagram
    items:
      - { id: body, body: true, title: 'Could PrEP be right for you?' }
  - { kind: evidence, id: ev, title: Recommendations }
links: []
---

```mermaid
flowchart TD
  start["I ask everyone about sex and<br/>drugs. Is that all right?"] --> part["Partners in the last 6 months? Condoms?<br/>A partner with HIV, treated?"]
  part --> need{"Risk by sex, or<br/>shared needles?"}
  need -->|no| tell["Tell about PrEP anyway;<br/>life can change"]
  need -->|yes| hot{"Risk in the last<br/>3 days?"}
  hot -->|yes| pep["Emergency tablets<br/>today"]
  hot -->|no| fresh{"Fever, rash, sore throat<br/>in the past month?"}
  fresh -->|yes| rna["Search for the virus itself<br/>before starting"]
  fresh -->|no| tst["HIV, hepatitis B, kidneys,<br/>chlamydia, gonorrhoea, syphilis"]
  tst --> body["Weight, pregnancy, breastfeeding,<br/>other medicines?"]
  body --> choose["Choose together:<br/>tablets or injections"]
  click choose "/diagrams/hiv-prep-choices"
  click start "/diagrams/sexual-history"
```

Point at a box to see the recommendation behind it.

The time limits of 6 months and 3 days, the signs of fresh HIV and the emergency tablets are general knowledge here.
