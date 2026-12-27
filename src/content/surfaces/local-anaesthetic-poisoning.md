---
title: 'Poisoning by a local anaesthetic'
license: za-ndoh
diagram:
  summary: 'Oxygen, stop fits, lipid emulsion.'
  topic: Emergencies and surgery
  status: draft
  drafted: 2026-12-27
  conditions: [{ name: 'Local anaesthetic systemic toxicity' }]
  specialties: [Anaesthesia, Emergency medicine]
  systems: [Nervous system, Cardiovascular system]
  stages: [Treatment]
  patients: [Adults]
  boxes:
    start: [za-ana/l1]
    fit: [za-ana/l1]
    dz: [za-ana/l1]
    arr: [za-ana/l3]
    cpr: [za-ana/l3]
    lip: [za-ana/l2]
    st: [za-ana/l2, za-ana/l4]
    rep: [za-ana/l2]
    end1: [za-ana/l4]
columns:
  - kind: text
    id: tx
    title: Diagram
    items:
      - { id: body, body: true, title: 'Poisoning by a local anaesthetic' }
  - { kind: evidence, id: ev, title: Recommendations }
  - kind: anatomy
    id: an
    title: Anatomy
    items:
      - { id: heart, label: Heart, latin: 'cor', select: ['TA98HEART:male:whole'] }
links:
  - { from: 'box:arr', to: heart, type: shown-on-body }
---

```mermaid
flowchart TD
  start["Unwell after a local anaesthetic:<br/>stop it, 100% oxygen"] --> fit{"Fits?"}
  fit -->|yes| dz["Diazepam"]
  fit -->|no| arr{"Cardiac arrest?"}
  dz --> arr
  arr -->|yes| cpr["Resuscitate with small<br/>doses of adrenaline"]
  arr -->|no| lip["Lipid emulsion 20%<br/>by vein"]
  cpr --> lip
  lip --> st{"Circulation<br/>stable?"}
  st -->|no| rep["Repeat the dose, up to<br/>10 ml/kg in all"]
  rep --> st
  st -->|yes| end1["Go on for<br/>10 minutes"]
```

Point at a box to see the recommendation behind it.

Largest doses: lidocaine 3 mg/kg, with adrenaline 7 mg/kg; bupivacaine 2 mg/kg.
