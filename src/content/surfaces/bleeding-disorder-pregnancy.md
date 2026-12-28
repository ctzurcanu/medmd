---
title: 'Pregnancy with a bleeding disorder'
license: cc-by-4.0
diagram:
  summary: 'Von Willebrand disease and carriers of haemophilia.'
  topic: Blood
  status: draft
  drafted: 2026-12-28
  conditions: [{ name: 'Blood coagulation disorders, inherited' }, { name: 'Pregnancy' }]
  specialties: [Haematology, Obstetrics]
  systems: [Blood, Reproductive system]
  stages: [Treatment]
  patients: [Pregnant women]
  boxes:
    start: [ahcdo-preg-2019/coun]
    third: [ahcdo-preg-2019/lev]
    lev: [ahcdo-preg-2019/lev]
    good: [ahcdo-preg-2019/lev, ahcdo-preg-2019/after]
    give: [ahcdo-preg-2019/lev, ahcdo-preg-2019/txa, ahcdo-preg-2019/high]
    birth: none
    baby: [ahcdo-preg-2019/im, ahcdo-preg-2019/proph]
    warn: [ahcdo-preg-2019/head]
columns:
  - kind: text
    id: tx
    title: Diagram
    items:
      - { id: body, body: true, title: 'Pregnancy with a bleeding disorder' }
  - { kind: evidence, id: ev, title: Recommendations }
links: []
---

```mermaid
flowchart TD
  start["Known disorder or carrier: plan<br/>before or early in pregnancy"] --> third["Measure the factor early and<br/>at 28 and 34 weeks"]
  third --> lev{"Over 50 IU/dL<br/>before birth?"}
  lev -->|yes| good["Birth as usual,<br/>also spinal anaesthesia"]
  lev -->|no| give["Factor or desmopressin and<br/>tranexamic acid for birth"]
  good --> birth["Baby may be affected: no vacuum,<br/>no scalp electrode"]
  give --> birth
  birth --> baby["Cord blood; no injection into<br/>muscle until the result"]
  baby --> warn["Mother: late bleeding for weeks.<br/>Baby: vomiting, fits, sleepy: hospital"]
```

Point at a box to see the recommendation behind it.

The weeks of measuring, spinal anaesthesia, vacuum and late bleeding of the mother are general knowledge.
