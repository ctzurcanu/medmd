---
title: "Chlamydia: treatment"
license: cdc-public-domain
diagram:
  summary: "Drugs in and outside pregnancy, partners, and tests afterwards."
  topic: Sexual health
  status: draft
  drafted: 2026-12-27
  conditions: [{ name: Chlamydia infections }]
  specialties: [General practice, Gynaecology, Infectious diseases]
  systems: [Reproductive system, Urinary system]
  stages: [Treatment, Follow-up]
  patients: [Adults, Adolescents, Pregnant women]
  boxes:
    start: none
    preg: [cdc-chlamydia-2021/pregnancy]
    azi: [cdc-chlamydia-2021/pregnancy]
    dox: [cdc-chlamydia-2021/regimen]
    doxy: [cdc-chlamydia-2021/regimen]
    alt: [cdc-chlamydia-2021/alternative]
    cure: [cdc-chlamydia-2021/cure]
    partners: [cdc-chlamydia-2021/partners]
    retest: [cdc-chlamydia-2021/retest]
columns:
  - kind: text
    id: tx
    title: Diagram
    items:
      - { id: body, body: true, title: "Chlamydia: treatment" }
  - { kind: evidence, id: ev, title: Recommendations }
  - kind: anatomy
    id: an
    title: Anatomy
    model: female-ta98
    items:
      - { id: cervix, label: "Cervix of the uterus", latin: "cervix uteri", select: ["TA98FEMALE:A09.1.03.010"], view: front }
links:
  - { from: 'box:preg', to: cervix, type: shown-on-body }
---

```mermaid
flowchart TD
  start["Chlamydia found"]
  preg{"Pregnant?"}
  azi["Azithromycin 1 g once; or amoxicillin 500 mg 3 times a day for 7 days"]
  dox{"Can take doxycycline for 7 days?"}
  doxy["Doxycycline 100 mg twice a day for 7 days"]
  alt["Azithromycin 1 g once, or levofloxacin 500 mg a day for 7 days"]
  cure["Test of cure after about 4 weeks"]
  partners["Treat partners of the past 60 days; no sex until all are treated"]
  retest(["Test again after about 3 months"])
  start --> preg
  preg -->|"yes"| azi
  azi --> cure
  cure --> partners
  preg -->|"no"| dox
  dox -->|"yes"| doxy
  dox -->|"no"| alt
  doxy --> partners
  alt --> partners
  partners --> retest
```
