---
title: 'Painful periods: what to ask'
license: cc-by-nc-sa-4.0
diagram:
  summary: 'Common, or a sign of another illness?'
  topic: Pregnancy and newborn
  anamnesis: Sexual and reproductive history
  status: draft
  drafted: 2026-12-29
  conditions: [{ name: 'Dysmenorrhea' }]
  specialties: [Gynaecology, General practice]
  systems: [Reproductive system]
  stages: [Diagnosis]
  patients: [Women, Adolescents]
  boxes:
    since: [smj-dysmen-2023/pain]
    when_: [smj-dysmen-2023/pain]
    flow: [smj-dysmen-2023/cyc]
    red_: [smj-dysmen-2023/red]
    red2: [smj-dysmen-2023/red]
    fam_: [smj-dysmen-2023/fam]
    try_: [smj-dysmen-2023/tried]
    life_: [smj-dysmen-2023/life]
    typ: [smj-dysmen-2023/exam]
    sex_: [smj-dysmen-2023/sex]
    look: none
columns:
  - kind: text
    id: tx
    title: Diagram
    items:
      - { id: body, body: true, title: 'Painful periods: what to ask' }
  - { kind: evidence, id: ev, title: Recommendations }
  - kind: anatomy
    id: an
    title: Anatomy
    items:
      - { id: uterus, label: Uterus, latin: 'uterus', select: ['TA98FEMALE:A09.1.03.001'], view: front }
links:
  - { from: 'box:when_', to: uterus, type: shown-on-body }
---

```mermaid
flowchart TD
  since["First period at what age? Pain from<br/>the start, or years later?"] --> when_["Which days? Belly, back,<br/>thighs?"]
  when_ --> flow["How long, how heavy,<br/>regular?"]
  flow --> red_{"Later start, worse each year, bleeding<br/>between, deep pain at sex?"}
  red_ -->|yes| look["Look for a cause:<br/>ultrasound, specialist"]
  red_ -->|no| fam_["Endometriosis in mother<br/>or sister?"]
  fam_ --> try_["Which painkillers, how much?<br/>Heat, pill, sport?"]
  try_ --> red2{"No better after<br/>3 cycles?"}
  red2 -->|yes| look
  red2 -->|no| sex_["Ask alone: partner, contraception,<br/>anything against your will?"]
  sex_ --> life_["School, work or sport<br/>missed? Mood?"]
  life_ --> typ["Typical and never had sex:<br/>no internal examination"]
  click look "/diagrams/endometriosis"
  click sex_ "/diagrams/sexual-history"
```

Point at a box to see the recommendation behind it.

Painkiller doses and seeing the young person alone are general knowledge.
