---
title: 'Acute diverticulitis'
license: cc-by-4.0
diagram:
  summary: 'From treatment at home without antibiotics to emergency surgery.'
  topic: Digestive system
  status: draft
  drafted: 2026-12-27
  conditions: [{ name: 'Diverticulitis' }]
  specialties: [Surgery, Emergency medicine, General practice]
  systems: [Digestive system]
  stages: [Diagnosis, Treatment]
  patients: [Adults]
  boxes:
    start: [wses-diverticulitis-2020/ct]
    find: none
    unc: [wses-diverticulitis-2020/noabx, wses-diverticulitis-2020/imm]
    home: [wses-diverticulitis-2020/noabx, wses-diverticulitis-2020/home]
    abx: [wses-diverticulitis-2020/imm]
    gas: [wses-diverticulitis-2020/gas]
    size: none
    small: [wses-diverticulitis-2020/small]
    big: [wses-diverticulitis-2020/big]
    colo: [wses-diverticulitis-2020/colo]
    per: [wses-diverticulitis-2020/hart, wses-diverticulitis-2020/anas, wses-diverticulitis-2020/dcs]
columns:
  - kind: text
    id: tx
    title: Diagram
    items:
      - { id: body, body: true, title: 'Acute diverticulitis' }
  - { kind: evidence, id: ev, title: Recommendations }
  - kind: anatomy
    id: an
    title: Anatomy
    items:
      - { id: sigmoid, label: Sigmoid colon, latin: 'colon sigmoideum', select: ['ZA:Sigmoid colon'], view: front, around: [skeletal, digestive] }
links:
  - { from: 'box:start', to: sigmoid, type: shown-on-body }
---

```mermaid
flowchart TD
  start["Suspected diverticulitis:<br/>CT"] --> find{"What does<br/>CT show?"}
  find -->|uncomplicated| unc{"Systemic inflammation<br/>or weak immunity?"}
  unc -->|no| home["At home, no antibiotics;<br/>review within 7 days"]
  unc -->|yes| abx["Antibiotics, by mouth<br/>if possible"]
  find -->|gas by the bowel| gas["Antibiotics"]
  find -->|abscess| size{"Above 4 to<br/>5 cm?"}
  size -->|no| small["Antibiotics"]
  size -->|yes| big["Drain +<br/>antibiotics"]
  small --> colo["Colon check at<br/>4 to 6 weeks"]
  big --> colo
  find -->|peritonitis| per["Emergency surgery"]
```

Point at a box to see the recommendation behind it.

In peritonitis, stable people without other illness can have resection with a join; critically ill people have a Hartmann procedure. See also [diverticulitis in older people](../diverticulitis-older-people/).
