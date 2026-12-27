---
title: 'Iron tablets overdose'
license: za-ndoh
diagram:
  summary: 'Level, bowel irrigation and antidote.'
  topic: Emergencies and surgery
  status: draft
  drafted: 2026-12-27
  conditions: [{ name: 'Iron poisoning' }]
  specialties: [Emergency medicine, Toxicology]
  systems: [Digestive system, Blood]
  stages: [Treatment]
  patients: [Adults]
  boxes:
    start: [za-poison/fe1]
    big: [za-poison/fe2]
    wbi: [za-poison/fe2]
    sev: [za-poison/fe3]
    dfo: [za-poison/fe3]
    w: [za-poison/fe1]
columns:
  - kind: text
    id: tx
    title: Diagram
    items:
      - { id: body, body: true, title: 'Iron tablets overdose' }
  - { kind: evidence, id: ev, title: Recommendations }
  - kind: anatomy
    id: an
    title: Anatomy
    items:
      - { id: stomach, label: Stomach, latin: 'gaster', select: ['ZA:Stomach'] }
links:
  - { from: 'box:start', to: stomach, type: shown-on-body }
---

```mermaid
flowchart TD
  start["Iron overdose: level after<br/>4–6 hours, X-ray"] --> big{"Over 60 mg/kg, slow-release,<br/>or tablets on X-ray?"}
  big -->|yes| wbi["Bowel irrigation;<br/>no charcoal"]
  big -->|no| sev{"Severe signs or level<br/>over 90 µmol/l?"}
  wbi --> sev
  sev -->|yes| dfo["Deferoxamine<br/>by vein"]
  sev -->|no| w["Repeat the level<br/>every 6 hours"]
```

Point at a box to see the recommendation behind it.

A level over 60 µmol/l with lasting vomiting or diarrhoea is also a reason for the antidote.
