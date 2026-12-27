---
title: 'Paracetamol overdose'
license: za-ndoh
diagram:
  summary: 'When to give acetylcysteine.'
  topic: Emergencies and surgery
  status: draft
  drafted: 2026-12-27
  conditions: [{ name: 'Paracetamol poisoning' }]
  specialties: [Emergency medicine, Toxicology]
  systems: [Digestive system]
  stages: [Treatment]
  patients: [Adults]
  boxes:
    start: [za-poison/pa1]
    tox: [za-poison/pa1]
    no: [za-poison/pa1]
    time: [za-poison/pa3]
    now: [za-poison/pa3, za-poison/pa2]
    lev: [za-poison/pa1]
    line: [za-poison/pa1]
    nac: [za-poison/pa2]
    end1: [za-poison/pa4]
    safe: [za-poison/pa1]
columns:
  - kind: text
    id: tx
    title: Diagram
    items:
      - { id: body, body: true, title: 'Paracetamol overdose' }
  - { kind: evidence, id: ev, title: Recommendations }
  - kind: anatomy
    id: an
    title: Anatomy
    items:
      - { id: liver, label: Liver, latin: 'hepar', select: ['ZA:Liver'], view: front }
links:
  - { from: 'box:start', to: liver, type: shown-on-body }
---

```mermaid
flowchart TD
  start["Paracetamol<br/>overdose"] --> tox{"Over 200 mg/kg or 10 g,<br/>or time unknown?"}
  tox -->|no| no["Poisoning unlikely"]
  tox -->|yes| time{"Over 8 hours ago?"}
  time -->|yes| now["Acetylcysteine at once,<br/>then blood level"]
  time -->|no| lev["Blood level from<br/>4 hours on"]
  lev --> line{"Above the line on<br/>the nomogram?"}
  line -->|yes| nac["Acetylcysteine<br/>by vein"]
  line -->|no| safe["No antidote"]
  now --> end1["Go on until liver tests<br/>and level are normal"]
  nac --> end1
```

Point at a box to see the recommendation behind it.

Many small overdoses over days are not covered by the nomogram: ask a poison centre. After any overdose on purpose, see [suicide risk](../suicide-risk/).
