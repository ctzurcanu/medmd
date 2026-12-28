---
title: 'The pregnancy test: what to ask'
license: cdc-public-domain
diagram:
  summary: 'First: what do you hope for?'
  topic: Metabolism and weight
  anamnesis: Sexual and reproductive history
  status: draft
  drafted: 2026-12-28
  conditions: [{ name: 'Pregnancy tests' }]
  specialties: [Gynaecology, General practice]
  systems: [Reproductive system]
  stages: [Diagnosis]
  patients: [Women]
  boxes:
    plan_: [cdc-qfp-2014/pthist]
    pos_: [cdc-qfp-2014/ptpos]
    far: [cdc-qfp-2014/ptpos]
    sup: [cdc-qfp-2014/ptpos]
    ill: [cdc-qfp-2014/pthist]
    neg_: [cdc-qfp-2014/ptneg]
    contr: [cdc-qfp-2014/ptneg]
    start: none
    res: none
    em: none
    opt: none
    pre: none
    meth: none
columns:
  - kind: text
    id: tx
    title: Diagram
    items:
      - { id: body, body: true, title: 'The pregnancy test: what to ask' }
  - { kind: evidence, id: ev, title: Recommendations }
  - kind: anatomy
    id: an
    title: Anatomy
    items:
      - { id: uterus, label: Uterus, latin: 'uterus', select: ['TA98FEMALE:A09.1.03.001'], view: front }
links:
  - { from: 'box:em', to: uterus, type: shown-on-body }
---

```mermaid
flowchart TD
  start["When was your last period? Was it<br/>like the others? Pain, bleeding?"] --> plan_["What result do<br/>you hope for?"]
  plan_ --> res{"Test"}
  res -->|positive| pos_{"Strong pain, bleeding<br/>or faint?"}
  pos_ -->|yes| em["Emergency: pregnancy<br/>outside the womb?"]
  pos_ -->|no| far["Count the weeks; unsure:<br/>examination or ultrasound"]
  far --> ill["Illnesses, medicines,<br/>alcohol, tobacco?"]
  ill --> sup["Who stands by you? Are you<br/>safe at home?"]
  sup --> opt["Talk about the<br/>next steps she wants"]
  res -->|negative| neg_["Why did you think so? Test again<br/>in a week if too early"]
  neg_ --> contr{"Wants<br/>a child?"}
  contr -->|yes| pre["Prepare: folic acid,<br/>vaccinations"]
  contr -->|no| meth["Trouble with the pill or condoms?<br/>Find what fits"]
  click pre "/diagrams/before-pregnancy-history"
  click meth "/diagrams/contraception-history"
```

Point at a box to see the recommendation behind it.

The danger signs, the repeat after a week, safety at home and folic acid are general knowledge.
