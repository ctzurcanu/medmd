---
title: 'Infertility: finding the cause'
license: cc-by-nc-3.0-igo
diagram:
  summary: 'First tests for both partners, and the treatment WHO suggests for each cause.'
  topic: Pregnancy and newborn
  status: draft
  drafted: 2026-12-27
  conditions: [{ name: 'Infertility' }]
  specialties: [Gynaecology, Urology, General practice]
  systems: [Reproductive system]
  stages: [Diagnosis, Treatment]
  patients: [Women, Men, Couples]
  boxes:
    start: [who-infertility-2025/def]
    life: [who-infertility-2025/life]
    sem: [who-infertility-2025/sem]
    varic: [who-infertility-2025/varic]
    ov: [who-infertility-2025/ov]
    cause: [who-infertility-2025/ov, who-infertility-2025/tube, who-infertility-2025/cav]
    horm: [who-infertility-2025/pcos, who-infertility-2025/prl]
    tube: [who-infertility-2025/tube]
    age: [who-infertility-2025/mild, who-infertility-2025/sev]
    surg: [who-infertility-2025/mild]
    ivf: [who-infertility-2025/sev, who-infertility-2025/hydro]
    cav: [who-infertility-2025/cav]
    unex: none
columns:
  - kind: text
    id: tx
    title: Diagram
    items:
      - { id: body, body: true, title: 'Infertility: finding the cause' }
  - { kind: evidence, id: ev, title: Recommendations }
  - kind: anatomy
    id: an
    title: Anatomy
    items:
      - { id: uterus, label: Uterus, latin: 'uterus', select: ['TA98FEMALE:A09.1.03.001'], view: front }
      - { id: ovaries, label: Ovaries, latin: 'ovaria', select: ['TA98FEMALE:A09.1.01.001'], view: front }
links:
  - { from: 'box:cav', to: uterus, type: shown-on-body }
  - { from: 'box:ov', to: ovaries, type: shown-on-body }
  - { from: 'box:horm', to: ovaries, type: shown-on-body }
---

```mermaid
flowchart TD
  start["No pregnancy after<br/>12 months"] --> life["Lifestyle advice<br/>for both"]
  life --> sem["Semen analysis; repeat after<br/>11 weeks only if abnormal"]
  life --> ov["Confirm ovulation:<br/>progesterone"]
  sem -->|varicocele| varic["Treat the<br/>varicocele"]
  ov --> cause{"What is found<br/>or suspected?"}
  cause -->|no ovulation| horm["Polycystic ovaries: letrozole.<br/>High prolactin: cabergoline"]
  cause -->|tubes| tube["Test whether the<br/>tubes are open"]
  tube --> age{"Under 35 and mild to<br/>moderate disease?"}
  age -->|yes| surg["Surgery"]
  age -->|no| ivf["IVF; first treat<br/>a hydrosalpinx"]
  cause -->|womb cavity| cav["Saline infusion<br/>sonography"]
  cause -->|nothing in either| unex(["Unexplained infertility"])
  click unex "/diagrams/unexplained-infertility"
```

Point at a box to see the recommendation behind it.

Low ovarian reserve is judged by age rather than by tests.
