---
title: 'Care after sexual assault'
license: za-ndoh
diagram:
  summary: 'What is urgent, by hours since the assault.'
  topic: Sexual health
  status: draft
  drafted: 2026-12-27
  conditions: [{ name: 'Sexual assault' }]
  specialties: [Emergency medicine, Gynaecology, General practice]
  systems: [Reproductive system, Immune system]
  stages: [Prevention, Treatment]
  patients: [Adults, Adolescents]
  boxes:
    start: [za-gyn/sa1]
    h: [za-gyn/sa2]
    pep: [za-gyn/sa2]
    sti: [za-gyn/sa5]
    preg: [za-gyn/sa3]
    ec: [za-gyn/sa3, za-gyn/sa4]
    late: [za-gyn/sa6]
columns:
  - kind: text
    id: tx
    title: Diagram
    items:
      - { id: body, body: true, title: 'Care after sexual assault' }
  - { kind: evidence, id: ev, title: Recommendations }
links: []
---

```mermaid
flowchart TD
  start["Safety, support, examination<br/>and blood tests"] --> h{"Within<br/>72 hours?"}
  h -->|yes| pep["HIV prevention<br/>medicines now"]
  h -->|no| sti["Antibiotics against sexually<br/>transmitted infections"]
  pep --> sti
  sti --> preg{"Can she become pregnant,<br/>and within 5 days?"}
  preg -->|yes| ec["Copper coil or<br/>levonorgestrel now"]
  ec --> late["Period over 7 days late:<br/>pregnancy test"]
```

Point at a box to see the recommendation behind it.

Levonorgestrel is doubled above 80 kg, or with medicines such as rifampicin or carbamazepine. See [HIV after exposure](../hiv-pep/) and [emergency contraception](../emergency-contraception/).
