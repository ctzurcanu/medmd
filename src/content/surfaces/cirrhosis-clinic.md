---
title: 'Cirrhosis with complications: care at the clinic'
license: cc-by-nc-4.0
diagram:
  summary: 'What to look at, at every visit.'
  topic: Digestive system
  status: draft
  drafted: 2026-12-27
  conditions: [{ name: 'Cirrhosis' }]
  specialties: [Gastroenterology]
  systems: [Digestive system]
  stages: [Follow-up]
  patients: [Adults]
  boxes:
    start: [bsg-cirrhosis-opd-2023/spec]
    cause: none
    asc: [bsg-cirrhosis-opd-2023/para]
    drain: [bsg-cirrhosis-opd-2023/para, bsg-cirrhosis-opd-2023/sbp]
    he: [bsg-cirrhosis-opd-2023/drive]
    lac: [bsg-cirrhosis-opd-2023/drive]
    var: [bsg-cirrhosis-opd-2023/oes, bsg-cirrhosis-opd-2023/prot]
    bad: [bsg-cirrhosis-opd-2023/pall]
    tx: [bsg-cirrhosis-opd-2023/pall]
    again: none
columns:
  - kind: text
    id: tx
    title: Diagram
    items:
      - { id: body, body: true, title: 'Cirrhosis with complications: care at the clinic' }
  - { kind: evidence, id: ev, title: Recommendations }
  - kind: anatomy
    id: an
    title: Anatomy
    items:
      - { id: liver, label: Liver, latin: 'hepar', select: ['ZA:Liver'], view: front }
links:
  - { from: 'box:start', to: liver, type: shown-on-body }
---

```mermaid
flowchart TD
  start["Cirrhosis with a complication:<br/>specialist clinic"] --> cause["Treat the cause:<br/>alcohol, virus, weight"]
  cause --> asc{"Water in<br/>the belly?"}
  asc -->|yes| drain["Little salt, water tablets, planned<br/>drainage; prevent infection"]
  asc -->|no| he{"Has been<br/>confused?"}
  drain --> he
  he -->|yes| lac["Lactulose; no driving<br/>for 3 months"]
  he -->|no| var["Prevent bleeding, or look every year;<br/>eat enough protein"]
  lac --> var
  var --> bad{"Two unplanned admissions<br/>in 6 months?"}
  bad -->|yes| tx["Transplant? Talk also<br/>about palliative care"]
  bad -->|no| again["Ultrasound every<br/>6 months"]
```

Point at a box to see the recommendation behind it.

Rules on driving are those of the United Kingdom. Causes, lactulose, salt and ultrasound are general knowledge.
