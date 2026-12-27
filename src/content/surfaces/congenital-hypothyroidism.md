---
title: 'Congenital hypothyroidism'
license: cc-by-nc-4.0
diagram:
  summary: 'From the newborn screening test to levothyroxine.'
  topic: Hormones
  status: draft
  drafted: 2026-12-27
  conditions: [{ name: 'Congenital hypothyroidism' }]
  specialties: [Paediatrics, Endocrinology, Neonatology]
  systems: [Endocrine system]
  stages: [Screening, Diagnosis, Treatment]
  patients: [Newborns]
  boxes:
    start: [endo-ern-ch-2021/scr, endo-ern-ch-2021/again]
    conf: [endo-ern-ch-2021/conf]
    res: none
    treat: [endo-ern-ch-2021/now, endo-ern-ch-2021/tsh20, endo-ern-ch-2021/dose, endo-ern-ch-2021/img]
    mid: [endo-ern-ch-2021/mid]
    cen: [endo-ern-ch-2021/cen]
    adr: [endo-ern-ch-2021/adr]
    fu: [endo-ern-ch-2021/fu]
columns:
  - kind: text
    id: tx
    title: Diagram
    items:
      - { id: body, body: true, title: 'Congenital hypothyroidism' }
  - { kind: evidence, id: ev, title: Recommendations }
links: []
---

```mermaid
flowchart TD
  start["Newborn screening:<br/>TSH is high"] --> conf["Expert centre: serum<br/>free T4 and TSH"]
  conf --> res{"Result?"}
  res -->|low free T4 with high TSH,<br/>or TSH above 20| treat["Levothyroxine now; do not<br/>wait for imaging"]
  res -->|TSH 6 to 20 after day 21,<br/>free T4 normal| mid["Treat and retest later, or<br/>retest in 1 to 2 weeks"]
  res -->|low free T4,<br/>TSH not high| cen["Central<br/>hypothyroidism?"]
  cen --> adr["Check the adrenals first,<br/>then levothyroxine"]
  treat --> fu["Check after 1 to 2 weeks, then every<br/>2 weeks until TSH is normal"]
  adr --> fu
```

Point at a box to see the recommendation behind it.

Start as soon as possible, not later than 2 weeks after birth. Premature, small or sick babies and same-sex twins need a second screening sample. TSH is in mU/L.
