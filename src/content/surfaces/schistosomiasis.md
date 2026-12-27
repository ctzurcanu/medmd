---
title: 'Schistosomiasis'
license: cdc-public-domain
diagram:
  summary: 'When to treat after fresh water contact, and how much.'
  topic: Infections
  status: draft
  drafted: 2026-12-27
  conditions: [{ name: 'Schistosomiasis' }]
  specialties: [Infectious diseases, Travel medicine]
  systems: [Digestive system, Urinary system]
  stages: [Treatment]
  patients: [Adults, Children]
  boxes:
    start: none
    time: [cdc-schisto-2024/time]
    wait: [cdc-schisto-2024/time]
    sp: [cdc-schisto-2024/std, cdc-schisto-2024/asia]
    std: [cdc-schisto-2024/std]
    asia: [cdc-schisto-2024/asia]
    fu: [cdc-schisto-2024/fu]
columns:
  - kind: text
    id: tx
    title: Diagram
    items:
      - { id: body, body: true, title: 'Schistosomiasis' }
  - { kind: evidence, id: ev, title: Recommendations }
  - kind: anatomy
    id: an
    title: Anatomy
    items:
      - { id: liver, label: Liver, latin: 'hepar', select: ['ZA:Liver'], view: front }
      - { id: bladder, label: Bladder, latin: 'vesica urinaria', select: ['ZA:Urinary bladder'], view: front, around: [skeletal, urinary] }
links:
  - { from: 'box:start', to: liver, type: shown-on-body }
  - { from: 'box:start', to: bladder, type: shown-on-body }
---

```mermaid
flowchart TD
  start["Schistosomiasis after contact<br/>with fresh water"] --> time{"6–8 weeks since<br/>the last contact?"}
  time -->|no| wait["Wait: the drug works<br/>on adult worms"]
  time -->|yes| sp{"Which species?"}
  sp -->|Africa, Americas:<br/>mansoni, haematobium| std["Praziquantel 40 mg/kg,<br/>2 doses in one day"]
  sp -->|Asia: japonicum,<br/>mekongi| asia["Praziquantel 60 mg/kg,<br/>3 doses in one day"]
  std --> fu["Eggs seen before: test again<br/>after 1–2 months"]
  asia --> fu
  wait --> sp
```

Point at a box to see the recommendation behind it.

S. intercalatum is treated like S. mansoni. Disease of the brain or spinal cord is not covered by this page and needs a specialist.
