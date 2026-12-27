---
title: 'A rash in pregnancy'
license: ogl-3.0
diagram:
  summary: 'What to test for, with and without blisters.'
  topic: Pregnancy and newborn
  status: draft
  drafted: 2026-12-27
  conditions: [{ name: 'Rash' }, { name: 'Rubella' }, { name: 'Parvovirus B19' }, { name: 'Chickenpox' }]
  specialties: [Obstetrics, Infectious diseases]
  systems: [Skin, Reproductive system]
  stages: [Diagnosis]
  patients: [Pregnant women]
  boxes:
    start: none
    bl: [ukhsa-rash-pregnancy-2024/ves, ukhsa-rash-pregnancy-2024/mac]
    cp: [ukhsa-rash-pregnancy-2024/ves]
    mac: [ukhsa-rash-pregnancy-2024/mac]
    mea: [ukhsa-rash-pregnancy-2024/mea]
    pos: [ukhsa-rash-pregnancy-2024/ref]
    ref: [ukhsa-rash-pregnancy-2024/ref]
    re: none
columns:
  - kind: text
    id: tx
    title: Diagram
    items:
      - { id: body, body: true, title: 'A rash in pregnancy' }
  - { kind: evidence, id: ev, title: Recommendations }
  - kind: anatomy
    id: an
    title: Anatomy
    items:
      - { id: uterus, label: Uterus, latin: 'uterus', select: ['TA98FEMALE:A09.1.03.001'], view: front }
links:
  - { from: 'box:ref', to: uterus, type: shown-on-body }
---

```mermaid
flowchart TD
  start["New rash<br/>in pregnancy"] --> bl{"Blisters?"}
  bl -->|yes| cp["Chickenpox likely: urgent review;<br/>aciclovir within 24 hours"]
  bl -->|no| mac["Test for rubella, parvovirus B19<br/>and syphilis"]
  mac --> mea["Consider measles too:<br/>blood and oral fluid"]
  mea --> pos{"Infection found<br/>before 20 weeks?"}
  pos -->|yes| ref["Fetal medicine unit"]
  pos -->|no| re["Care by the<br/>cause found"]
```

Point at a box to see the recommendation behind it.

A woman who was only near someone with a rash follows [contact with a rash in pregnancy](../rash-contact-in-pregnancy/).
