---
title: 'Toxoplasmosis in pregnancy'
license: cc-by-4.0
diagram:
  summary: 'Protect the baby, then test it.'
  topic: Pregnancy and newborn
  status: draft
  drafted: 2026-12-27
  conditions: [{ name: 'Toxoplasmosis' }]
  specialties: [Obstetrics, Infectious diseases]
  systems: [Reproductive system, Immune system]
  stages: [Diagnosis, Treatment]
  patients: [Pregnant women]
  boxes:
    start: [toxo-2019/peri]
    spi: [toxo-2019/spi]
    amn: [toxo-2019/amn]
    neg: [toxo-2019/neg]
    pos: [toxo-2019/pos]
    bc: [toxo-2019/bcc]
columns:
  - kind: text
    id: tx
    title: Diagram
    items:
      - { id: body, body: true, title: 'Toxoplasmosis in pregnancy' }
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
  start["New toxoplasmosis infection<br/>in pregnancy"] --> spi["Spiramycin 3 times a day<br/>at once"]
  spi --> amn{"Amniocentesis from<br/>18 weeks: positive?"}
  amn -->|no| neg["Spiramycin<br/>until birth"]
  amn -->|yes| pos["Pyrimethamine, sulfonamide,<br/>folinic acid"]
  pos --> bc["Blood count every<br/>1–2 weeks"]
```

Point at a box to see the recommendation behind it.

This is the French approach; screening and treatment differ between countries. Folic acid does not replace folinic acid.
