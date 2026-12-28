---
title: 'Valproate and pregnancy'
license: cc-by-4.0
diagram:
  summary: 'A medicine that can harm the unborn child.'
  topic: Pregnancy and newborn
  status: draft
  drafted: 2026-12-28
  conditions: [{ name: 'Fetal valproate syndrome' }]
  specialties: [Neurology, Obstetrics, Psychiatry]
  systems: [Nervous system, Reproductive system]
  stages: [Prevention, Follow-up]
  patients: [Women, Children]
  boxes:
    start: [fvsd-2019/ppp]
    preg: [fvsd-2019/only]
    now: [fvsd-2019/only]
    plan: [fvsd-2019/ppp, fvsd-2019/fol]
    chg: [fvsd-2019/only]
    prot: [fvsd-2019/ppp]
    child: [fvsd-2019/check]
    help: [fvsd-2019/speech, fvsd-2019/sch]
columns:
  - kind: text
    id: tx
    title: Diagram
    items:
      - { id: body, body: true, title: 'Valproate and pregnancy' }
  - { kind: evidence, id: ev, title: Recommendations }
links: []
---

```mermaid
flowchart TD
  start["Girl or woman<br/>who takes valproate"] --> preg{"Pregnant<br/>now?"}
  preg -->|yes| now["Do not stop alone; specialist<br/>within days"]
  preg -->|no| plan{"Wants<br/>a child?"}
  plan -->|yes| chg["Change the medicine first, with the<br/>specialist; folic acid"]
  plan -->|no| prot["Safe contraception and a yearly talk;<br/>is there another medicine?"]
  now --> child["Child born: checks of heart, spine,<br/>growth, speech and learning"]
  child --> help["Trouble: speech therapy before<br/>2.5 years, help at school"]
```

Point at a box to see the recommendation behind it.

Not stopping alone is general knowledge: a seizure can be dangerous for mother and child. Some countries now advise caution for men too.
