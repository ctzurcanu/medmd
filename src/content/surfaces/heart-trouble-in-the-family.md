---
title: '“He had a heart attack”: ask again'
license: cc-by-4.0
diagram:
  summary: 'The family word may hide another heart disease.'
  topic: Heart and circulation
  anamnesis: Family history
  status: draft
  drafted: 2026-12-28
  conditions: [{ name: 'Cardiomyopathies' }, { name: 'Heart diseases' }]
  specialties: [Cardiology, General practice, Medical genetics]
  systems: [Cardiovascular system]
  stages: [Screening, Diagnosis]
  patients: [Adults]
  boxes:
    what: [nsgc-hcm-2024/attack]
    art: [nsgc-hcm-2024/attack]
    sud: [nsgc-hcm-2024/death]
    big_: [nsgc-hcm-2024/big]
    fail_: [nsgc-hcm-2024/fail]
    well_: [nsgc-hcm-2024/well, nsgc-hcm-2024/valve]
    start: none
    sus: none
    ref: none
    risk: none
columns:
  - kind: text
    id: tx
    title: Diagram
    items:
      - { id: body, body: true, title: '“He had a heart attack”: ask again' }
  - { kind: evidence, id: ev, title: Recommendations }
  - kind: anatomy
    id: an
    title: Anatomy
    items:
      - { id: heart, label: Heart, latin: 'cor', select: ['TA98HEART:male:whole'] }
links:
  - { from: 'box:art', to: heart, type: shown-on-body }
---

```mermaid
flowchart TD
  start["A relative had<br/>“something with the heart”"] --> what{"What exactly<br/>happened?"}
  what -->|"chest pain, stent, bypass"| art["Clogged arteries: at what age?<br/>Smoking, pressure, diabetes, cholesterol?"]
  what -->|fell down dead| sud["At rest or in sport? Seen by someone?<br/>Autopsy? Earlier fainting?"]
  what -->|big or thick heart| big_["Wide or thick? High pressure?<br/>Told that the family needs checks?"]
  what -->|"heart failure, transplant"| fail_["At what age, and<br/>from what cause?"]
  art --> well_
  sud --> well_["The healthy ones: chest pain, breathless,<br/>racing heart, ever seen a cardiologist?"]
  big_ --> well_
  fail_ --> well_
  well_ --> sus{"Young, sudden, or<br/>thick or wide heart?"}
  sus -->|yes| ref["Heart check and genetic advice<br/>for close relatives"]
  sus -->|no| risk["Work on the<br/>usual heart risks"]
  click sud "/diagrams/sudden-death-in-the-family"
```

Point at a box to see the recommendation behind it.

The two final steps are general knowledge drawn from the reasons the source gives.
