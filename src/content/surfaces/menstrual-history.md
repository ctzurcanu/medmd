---
title: 'Menstrual bleeding: what to ask'
license: cc-by-4.0
diagram:
  summary: 'How often, how long, how regular, how heavy, and between.'
  topic: Hormones
  anamnesis: Sexual and reproductive history
  status: draft
  drafted: 2026-12-28
  conditions: [{ name: 'Uterine hemorrhage' }, { name: 'Menstruation disturbances' }]
  specialties: [Gynaecology, General practice]
  systems: [Reproductive system]
  stages: [Diagnosis]
  patients: [Women]
  boxes:
    start: none
    pt: none
    f: [figo-aub-2024/freq]
    d: [figo-aub-2024/dur]
    r: [figo-aub-2024/reg, figo-aub-2024/ov]
    v: [figo-aub-2024/vol]
    b: [figo-aub-2024/inter]
    ab: [figo-aub-2024/chr]
    ok: [figo-aub-2024/freq, figo-aub-2024/dur, figo-aub-2024/reg, figo-aub-2024/vol]
    look: [figo-aub-2024/chr]
    acute: none
columns:
  - kind: text
    id: tx
    title: Diagram
    items:
      - { id: body, body: true, title: 'Menstrual bleeding: what to ask' }
  - { kind: evidence, id: ev, title: Recommendations }
  - kind: anatomy
    id: an
    title: Anatomy
    items:
      - { id: uterus, label: Uterus, latin: 'uterus', select: ['TA98FEMALE:A09.1.03.001'], view: front }
links:
  - { from: 'box:look', to: uterus, type: shown-on-body }
---

```mermaid
flowchart TD
  start{"Bleeding heavily now,<br/>dizzy, pale?"} -->|yes| acute["Emergency"]
  start -->|no| pt["First day of the last period?<br/>Could you be pregnant? Test"]
  pt --> f["How often?<br/>Normal: every 24–38 days"]
  f --> d["How long?<br/>Normal: up to 8 days"]
  d --> r["How regular? Normal: differs<br/>by up to 7–9 days"]
  r --> v["How heavy? Clots, through the clothes,<br/>stays at home, tired?"]
  v --> b["Between periods, after sex,<br/>after menopause?"]
  b --> ab{"Anything<br/>abnormal?"}
  ab -->|no| ok["Normal:<br/>explain"]
  ab -->|yes| look["Contraception, blood thinners, thyroid,<br/>bleeding in the family; then examine"]
  click acute "/diagrams/acute-uterine-bleeding"
```

Point at a box to see the recommendation behind it.

The pregnancy test, the signs of heavy bleeding, and the questions at the end are general knowledge.
