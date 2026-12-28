---
title: 'No child yet: questions for the man'
license: cdc-public-domain
diagram:
  summary: 'Half of the search is with him.'
  topic: Metabolism and weight
  anamnesis: Sexual and reproductive history
  status: draft
  drafted: 2026-12-28
  conditions: [{ name: 'Infertility, male' }]
  specialties: [Urology, General practice, Gynaecology]
  systems: [Reproductive system]
  stages: [Diagnosis]
  patients: [Men]
  boxes:
    kids: [cdc-qfp-2014/im]
    ill_: [cdc-qfp-2014/im, cdc-qfp-2014/malep]
    ops: [cdc-qfp-2014/im]
    sub: [cdc-qfp-2014/im, cdc-qfp-2014/malep]
    sex: [cdc-qfp-2014/im]
    fam: [cdc-qfp-2014/malep]
    start: none
    stop_: none
    adv: none
    sperm: none
columns:
  - kind: text
    id: tx
    title: Diagram
    items:
      - { id: body, body: true, title: 'No child yet: questions for the man' }
  - { kind: evidence, id: ev, title: Recommendations }
links: []
---

```mermaid
flowchart TD
  start["Trying for a year,<br/>or 6 months if she is over 35"] --> kids["Ever a child or a pregnancy,<br/>also with another partner?"]
  kids --> ill_["Diabetes, overweight, mumps, testicle<br/>that came down late?"]
  ill_ --> ops["Operations or injury in the groin,<br/>infections, chemotherapy?"]
  ops --> sub["Testosterone, muscle builders, tobacco, cannabis?<br/>Heat or chemicals at work?"]
  sub --> fam["Inherited illness<br/>in the family?"]
  fam --> sex["How often do you have sex?<br/>Erection or ejaculation trouble?"]
  sex --> stop_{"Takes<br/>testosterone?"}
  stop_ -->|yes| adv["It stops sperm: speak to<br/>the doctor before stopping"]
  stop_ -->|no| sperm["Sperm test, at the same time<br/>as her tests"]
  adv --> sperm
  click start "/diagrams/infertility-history"
```

Point at a box to see the recommendation behind it.

The first box, mumps, undescended testicle, chemotherapy, testosterone, cannabis and the sperm test are general knowledge.
