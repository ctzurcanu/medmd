---
title: 'Headache: warning signs'
license: cc-by-4.0
diagram:
  summary: 'The features in the history that point to a serious cause.'
  topic: Brain and nerves
  anamnesis: Warning signs
  status: draft
  drafted: 2026-12-27
  conditions: [{ name: 'Headache' }]
  specialties: [General practice, Neurology]
  systems: [Nervous system]
  stages: [Diagnosis]
  patients: [Adults, Children]
  boxes:
    start: [ehf-headache-2019/new]
    sud: [ehf-headache-2019/thunder]
    sah: [ehf-headache-2019/thunder]
    au: [ehf-headache-2019/aura]
    tia: [ehf-headache-2019/aura]
    pr: [ehf-headache-2019/press]
    mass: [ehf-headache-2019/press]
    old: [ehf-headache-2019/old]
    art: [ehf-headache-2019/old]
    oth: [ehf-headache-2019/neuro, ehf-headache-2019/co]
    sec: [ehf-headache-2019/neuro, ehf-headache-2019/co]
    many: [ehf-headache-2019/freq]
    over: [ehf-headache-2019/freq]
    prim: [ehf-headache-2019/primary]
columns:
  - kind: text
    id: tx
    title: Diagram
    items:
      - { id: body, body: true, title: 'Headache: warning signs' }
  - { kind: evidence, id: ev, title: Recommendations }
  - kind: anatomy
    id: an
    title: Anatomy
    items:
      - { id: brain, label: Brain, latin: 'encephalon', select: ['ZA:collection:Brain'], view: side }
links:
  - { from: 'box:sah', to: brain, type: shown-on-body }
  - { from: 'box:tia', to: brain, type: shown-on-body }
  - { from: 'box:mass', to: brain, type: shown-on-body }
---

```mermaid
flowchart TD
  start["New or changed headache"] --> sud{"Sudden and<br/>explosive?"}
  sud -->|yes| sah["Beware of subarachnoid<br/>haemorrhage"]
  sud -->|no| au{"Long, weak or<br/>first-ever aura?"}
  au -->|yes| tia["Beware of TIA<br/>or stroke"]
  au -->|no| pr{"Progressive, on cough<br/>or after head injury?"}
  pr -->|yes| mass["Beware of a mass or<br/>subdural haematoma"]
  pr -->|no| old{"New after 50, or<br/>polymyalgia?"}
  old -->|yes| art["Beware of<br/>temporal arteritis"]
  old -->|no| oth{"Focal signs, seizures,<br/>cancer, confusion?"}
  oth -->|yes| sec["Look for a secondary cause,<br/>carbon monoxide included"]
  oth -->|no| many{"Very frequent<br/>headache?"}
  many -->|yes| over["Ask in detail about<br/>medicines taken"]
  many -->|no| prim["Likely a common headache:<br/>manage in primary care"]
```

Point at a box to see the recommendation behind it.

The order of the questions is a layout choice. The guideline gives the warning signs as a list, all to be checked. It also names a family history of glaucoma as a sign to beware of glaucoma.
