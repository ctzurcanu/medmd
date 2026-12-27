---
title: 'Pregnant with an IUD in place'
license: cdc-public-domain
diagram:
  summary: 'Where is the pregnancy, and can the IUD come out?'
  topic: Sexual health
  status: draft
  drafted: 2026-12-27
  conditions: [{ name: 'Contraception' }, { name: 'Pregnancy' }]
  specialties: [Gynaecology, General practice, Obstetrics]
  systems: [Reproductive system]
  stages: [Diagnosis, Treatment]
  patients: [Pregnant women]
  boxes:
    start: [cdc-spr-iud-2024/ect]
    ect: [cdc-spr-iud-2024/ect]
    em: [cdc-spr-iud-2024/ect]
    str: [cdc-spr-iud-2024/rem, cdc-spr-iud-2024/us]
    rem: [cdc-spr-iud-2024/rem, cdc-spr-iud-2024/risk]
    us: [cdc-spr-iud-2024/us]
    stay: [cdc-spr-iud-2024/risk]
columns:
  - kind: text
    id: tx
    title: Diagram
    items:
      - { id: body, body: true, title: 'Pregnant with an IUD in place' }
  - { kind: evidence, id: ev, title: Recommendations }
  - kind: anatomy
    id: an
    title: Anatomy
    items:
      - { id: uterus, label: Uterus, latin: 'uterus', select: ['TA98FEMALE:A09.1.03.001'], view: front }
links:
  - { from: 'box:str', to: uterus, type: shown-on-body }
---

```mermaid
flowchart TD
  start["Pregnancy with<br/>an IUD"] --> ect{"Pregnancy outside<br/>the womb?"}
  ect -->|yes| em["Urgent care for<br/>ectopic pregnancy"]
  ect -->|no| str{"Strings visible?"}
  str -->|yes| rem["Remove the IUD as<br/>soon as possible"]
  str -->|no| us["Consider ultrasound<br/>to find it"]
  us -->|safe to reach| rem
  us -->|not reachable| stay["Explain the risks; seek care for<br/>bleeding, pain or fever"]
```

Point at a box to see the recommendation behind it.

Removal lowers the risk of miscarriage, infection and early birth but does not end it. For infection with an IUD in place see [pelvic infection with an IUD](../iud-pelvic-infection/).
