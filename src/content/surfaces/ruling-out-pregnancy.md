---
title: 'Ruling out pregnancy before contraception'
license: cdc-public-domain
diagram:
  summary: 'Six situations that are certain enough.'
  topic: Sexual health
  anamnesis: Sexual and reproductive history
  status: draft
  drafted: 2026-12-27
  conditions: [{ name: 'Contraception' }]
  specialties: [Gynaecology, General practice]
  systems: [Reproductive system]
  stages: [Diagnosis]
  patients: [Women]
  boxes:
    start: [cdc-spr-notpreg-2024/crit]
    sym: [cdc-spr-notpreg-2024/crit]
    test: [cdc-spr-notpreg-2024/unc]
    any: [cdc-spr-notpreg-2024/crit]
    yes: [cdc-spr-notpreg-2024/crit]
    which: [cdc-spr-notpreg-2024/unc]
    non: [cdc-spr-notpreg-2024/non]
    iud: [cdc-spr-notpreg-2024/iud]
columns:
  - kind: text
    id: tx
    title: Diagram
    items:
      - { id: body, body: true, title: 'Ruling out pregnancy before contraception' }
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
  start["Wants to start<br/>contraception"] --> sym{"Signs of<br/>pregnancy?"}
  sym -->|yes| test["Pregnancy test"]
  sym -->|no| any{"Any of the<br/>six situations?"}
  any -->|yes| yes["Certain enough:<br/>start any method"]
  any -->|no| which{"Which method?"}
  which -->|IUD| iud["Another method until<br/>certain"]
  which -->|any other| non["Start now; test after<br/>2–4 weeks"]
```

Point at a box to see the recommendation behind it.

The six situations:

- 7 days or less after the start of a normal period
- no sex since the start of the last period
- a reliable method used correctly all the time
- 7 days or less after a miscarriage or abortion
- within 4 weeks after a birth
- fully or nearly fully breastfeeding, no periods, and less than 6 months after a birth
