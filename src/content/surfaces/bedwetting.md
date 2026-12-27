---
title: 'Bedwetting'
license: cc-by-4.0
diagram:
  summary: 'From age 5: nobody is to blame.'
  topic: Children and adolescents
  status: draft
  drafted: 2026-12-27
  conditions: [{ name: 'Enuresis' }]
  specialties: [Paediatrics, Urology]
  systems: [Urinary system]
  stages: [Treatment]
  patients: [Children]
  boxes:
    start: [enuresis-2012/diary]
    red: none
    tests: none
    cons: [enuresis-2012/cons]
    soft: [enuresis-2012/cons]
    dayt: [enuresis-2012/day]
    blad: [enuresis-2012/day]
    pick: none
    al: none
    des: [enuresis-2012/desmo, enuresis-2012/water]
    ok: [enuresis-2012/desmo]
    spec: [enuresis-2012/spec]
columns:
  - kind: text
    id: tx
    title: Diagram
    items:
      - { id: body, body: true, title: 'Bedwetting' }
  - { kind: evidence, id: ev, title: Recommendations }
  - kind: anatomy
    id: an
    title: Anatomy
    items:
      - { id: bladder, label: Bladder, latin: 'vesica urinaria', select: ['ZA:Urinary bladder'], view: front, around: [skeletal, urinary] }
links:
  - { from: 'box:start', to: bladder, type: shown-on-body }
---

```mermaid
flowchart TD
  start["Wet bed from age 5:<br/>diary, urine test"] --> red{"Thirst, weight loss, pain,<br/>or dry before?"}
  red -->|yes| tests["Look for diabetes, infection,<br/>worries"]
  red -->|no| cons{"Constipated?"}
  cons -->|yes| soft["Treat<br/>that first"]
  cons -->|no| dayt{"Also wet or<br/>urgent by day?"}
  soft --> dayt
  dayt -->|yes| blad["Regular toilet times;<br/>bladder treatment"]
  dayt -->|no| pick{"What suits<br/>the family?"}
  pick -->|family can help at night| al["Alarm for<br/>2–3 months"]
  pick -->|"much urine at night,<br/>or quick help"| des["Desmopressin; no drinks<br/>afterwards"]
  al --> ok{"Dry?"}
  des --> ok
  ok -->|no| spec["Change or combine;<br/>then specialist"]
```

Point at a box to see the recommendation behind it.

The alarm, its length and the warning signs are general knowledge.
