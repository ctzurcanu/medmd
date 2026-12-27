---
title: 'Severe high blood pressure in pregnancy'
license: za-ndoh
diagram:
  summary: 'Lower it within the hour; look for severe signs.'
  topic: Pregnancy and newborn
  status: draft
  drafted: 2026-12-27
  conditions: [{ name: 'Pre-eclampsia' }, { name: 'Hypertension in pregnancy' }]
  specialties: [Obstetrics]
  systems: [Cardiovascular system, Reproductive system]
  stages: [Treatment]
  patients: [Pregnant women]
  boxes:
    start: [za-obs/h1]
    ni: [za-obs/h1]
    ok: [za-obs/h2]
    lab: [za-obs/h2]
    sev: [za-obs/h4]
    mg: [za-obs/h4]
    main: [za-obs/h3]
columns:
  - kind: text
    id: tx
    title: Diagram
    items:
      - { id: body, body: true, title: 'Severe high blood pressure in pregnancy' }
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
  start["160/110 or more in<br/>pregnancy: hospital"] --> ni["Nifedipine 10 mg by mouth,<br/>again after 30 minutes"]
  ni --> ok{"Below 160/110?"}
  ok -->|no| lab["Labetalol by vein"]
  ok -->|yes| sev{"Headache, vision trouble, pain under<br/>ribs, or bad blood tests?"}
  lab --> sev
  sev -->|yes| mg["Magnesium; plan<br/>the birth"]
  sev -->|no| main["Methyldopa<br/>or amlodipine"]
```

Point at a box to see the recommendation behind it.

ACE inhibitors and ARBs are not used in pregnancy. For a seizure see [eclampsia](../eclampsia/).
