---
title: 'Contraception: what to ask'
license: cdc-public-domain
diagram:
  summary: 'What you want, what you have, what suits you.'
  topic: Pregnancy and newborn
  anamnesis: Sexual and reproductive history
  status: draft
  drafted: 2026-12-28
  conditions: [{ name: 'Contraception' }]
  specialties: [Gynaecology, General practice]
  systems: [Reproductive system]
  stages: [Prevention]
  patients: [Adults, Adolescents]
  boxes:
    start: [cdc-qfp-2014/rap, cdc-qfp-2014/plan]
    soon: [cdc-qfp-2014/pw]
    ex: [cdc-qfp-2014/exp]
    last: [cdc-qfp-2014/hw]
    risk: [cdc-qfp-2014/hw]
    bp: [cdc-qfp-2014/phys]
    noest: none
    all_: [cdc-qfp-2014/exp]
    give: [cdc-qfp-2014/teach]
    man: [cdc-qfp-2014/hm]
columns:
  - kind: text
    id: tx
    title: Diagram
    items:
      - { id: body, body: true, title: 'Contraception: what to ask' }
  - { kind: evidence, id: ev, title: Recommendations }
links: []
---

```mermaid
flowchart TD
  start{"Would you like a child,<br/>and when?"} -->|soon| soon["Questions before<br/>pregnancy"]
  start -->|"no, or later"| ex["Which methods so far? What was<br/>good or bad? What matters to you?"]
  ex --> last["Last period, sex since then,<br/>recent birth, breastfeeding?"]
  last --> risk{"Smokes over 35, migraine with aura,<br/>clot, high pressure, breast cancer?"}
  risk -->|yes| noest["No oestrogen: other<br/>methods are safe"]
  risk -->|no| bp["Blood pressure if she<br/>wants oestrogen"]
  noest --> all_["Show all that fit, the<br/>most effective first"]
  bp --> all_
  all_ --> give["Start today if pregnancy is excluded;<br/>let her repeat how to use it"]
  give --> man["Men: condoms, partner's method,<br/>wishes; never delay condoms"]
  click give "/diagrams/ruling-out-pregnancy"
  click soon "/diagrams/before-pregnancy-history"
```

Point at a box to see the recommendation behind it.

The reasons against oestrogen are general knowledge; see the medical eligibility criteria.
