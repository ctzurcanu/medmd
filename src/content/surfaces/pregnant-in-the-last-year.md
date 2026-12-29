---
title: 'Pregnant now, or in the last year?'
license: cdc-public-domain
diagram:
  summary: 'One question for every woman in every clinic.'
  topic: Pregnancy and newborn
  anamnesis: Warning signs
  status: draft
  drafted: 2026-12-29
  conditions: [{ name: 'Pregnancy complications' }, { name: 'Postpartum period' }]
  specialties: [Emergency medicine, Obstetrics, General practice]
  systems: [Whole body]
  stages: [Screening, Diagnosis]
  patients: [Pregnant women, Women]
  boxes:
    ask_: [cdc-hearher-2026/ask]
    head_: [cdc-hearher-2026/head]
    heart_: [cdc-hearher-2026/heart]
    bleed_: [cdc-hearher-2026/bleed]
    belly_: [cdc-hearher-2026/belly]
    leg: [cdc-hearher-2026/swell]
    mind_: [cdc-hearher-2026/mind]
    bp_: [cdc-hearher-2026/bp]
    ob_: [cdc-hearher-2026/ob]
    usual: none
    any: none
    tell: none
columns:
  - kind: text
    id: tx
    title: Diagram
    items:
      - { id: body, body: true, title: 'Pregnant now, or in the last year?' }
  - { kind: evidence, id: ev, title: Recommendations }
links: []
---

```mermaid
flowchart TD
  ask_{"Pregnant now, or in<br/>the last 12 months?"} -->|no| usual["Usual history"]
  ask_ -->|yes| head_["Headache that stays, blurred sight,<br/>fainting?"]
  head_ --> heart_["Short of breath, chest pain,<br/>racing heart?"]
  heart_ --> bleed_["Bleeding, fluid, bad smell,<br/>fever of 38 or more?"]
  bleed_ --> belly_["Strong belly pain, cannot drink,<br/>baby moves less?"]
  belly_ --> leg["Swollen face or hands,<br/>one red painful leg?"]
  leg --> mind_["Thoughts of harming<br/>yourself or the baby?"]
  mind_ --> bp_["Measure blood pressure:<br/>over 140/90?"]
  bp_ --> any{"Any<br/>yes?"}
  any -->|yes| ob_["Obstetrician<br/>now"]
  any -->|no| tell["Tell her the signs<br/>to come back for"]
  click mind_ "/diagrams/perinatal-mood-history"
```

Point at a box to see the recommendation behind it.


