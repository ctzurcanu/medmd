---
title: 'Ectopic pregnancy'
license: za-ndoh
diagram:
  summary: 'Surgery, methotrexate or watching.'
  topic: Pregnancy and newborn
  status: draft
  drafted: 2026-12-27
  conditions: [{ name: 'Ectopic pregnancy' }]
  specialties: [Gynaecology, Obstetrics, Emergency medicine]
  systems: [Reproductive system]
  stages: [Diagnosis, Treatment]
  patients: [Pregnant women]
  boxes:
    start: [za-gyn/ec2]
    rup: [za-gyn/ec1]
    op: [za-gyn/ec1]
    trend: [za-gyn/ec2, za-gyn/ec3]
    w: [za-gyn/ec3]
    crit: [za-gyn/ec4]
    surg: [za-gyn/ec4]
    mtx: [za-gyn/ec4]
    day: [za-gyn/ec5, za-gyn/ec6]
    wk: [za-gyn/ec5]
    two: [za-gyn/ec6]
columns:
  - kind: text
    id: tx
    title: Diagram
    items:
      - { id: body, body: true, title: 'Ectopic pregnancy' }
  - { kind: evidence, id: ev, title: Recommendations }
  - kind: anatomy
    id: an
    title: Anatomy
    items:
      - { id: uterus, label: Uterus, latin: 'uterus', select: ['TA98FEMALE:A09.1.03.001'], view: front }
links:
  - { from: 'box:start', to: uterus, type: shown-on-body }
---

```mermaid
flowchart TD
  start["Ectopic pregnancy suspected:<br/>ultrasound and hCG"] --> rup{"Ruptured or<br/>unstable?"}
  rup -->|yes| op["Resuscitate and<br/>operate now"]
  rup -->|no| trend{"No pregnancy in the womb:<br/>hCG after 48 hours?"}
  trend -->|falling| w["Watching may<br/>be enough"]
  trend -->|not falling| crit{"Little pain, under 35 mm, no heartbeat,<br/>low hCG, can come back?"}
  crit -->|no| surg["Surgery: ask the<br/>gynaecologist"]
  crit -->|yes| mtx["Methotrexate,<br/>one injection"]
  mtx --> day{"hCG down 15% from<br/>day 4 to day 7?"}
  day -->|yes| wk["Weekly until<br/>undetectable"]
  day -->|no| two["Second dose;<br/>then specialist"]
```

Point at a box to see the recommendation behind it.

Low hCG means under 1,500 IU/l; up to 5,000 is accepted. Liver, kidney and blood tests come before methotrexate.
