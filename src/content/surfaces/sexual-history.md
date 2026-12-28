---
title: 'Sexual history: the five Ps'
license: cdc-public-domain
diagram:
  summary: 'Partners, practices, protection, past infections, pregnancy.'
  topic: Infections
  anamnesis: Sexual and reproductive history
  status: draft
  drafted: 2026-12-28
  conditions: [{ name: 'Sexually transmitted diseases' }, { name: 'Sexual health' }]
  specialties: [General practice, Gynaecology, Infectious diseases]
  systems: [Reproductive system]
  stages: [Screening, Prevention]
  patients: [Adults, Adolescents]
  boxes:
    start: [cdc-sexhist-2024/ok]
    p1: [cdc-sexhist-2024/p1]
    none: none
    p2: [cdc-sexhist-2024/p2]
    p3: [cdc-sexhist-2024/p3]
    p4: [cdc-sexhist-2024/p4]
    p5: [cdc-sexhist-2024/p5]
    last: [cdc-sexhist-2024/end_]
    act: [cdc-sexhist-2024/do]
columns:
  - kind: text
    id: tx
    title: Diagram
    items:
      - { id: body, body: true, title: 'Sexual history: the five Ps' }
  - { kind: evidence, id: ev, title: Recommendations }
links: []
---

```mermaid
flowchart TD
  start["I ask all my patients this, it stays<br/>between us. Is that all right?"] --> p1{"Partners: any kind of sex in<br/>the past months? With whom?"}
  p1 -->|no| none["Ask about earlier years,<br/>worries, wishes"]
  p1 -->|yes| p2["Practices: which kinds of sex?<br/>Drugs, money, apps?"]
  p2 --> p3["Protection: condoms how often,<br/>PrEP, vaccines?"]
  p3 --> p4["Past infections: you or<br/>your partner? Signs now?"]
  p4 --> p5["Pregnancy: do you want one?<br/>When? Contraception?"]
  none --> last["Anything else? Pain, pleasure,<br/>against your will?"]
  p5 --> last
  last --> act["Tests where contact was: throat, genitals,<br/>anus; vaccines, PrEP, condoms"]
```

Point at a box to see the recommendation behind it.

With adolescents: explain first where confidentiality ends (general knowledge).
