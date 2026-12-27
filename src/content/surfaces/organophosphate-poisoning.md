---
title: 'Pesticide poisoning (organophosphates)'
license: za-ndoh
diagram:
  summary: 'Atropine until the lungs are dry.'
  topic: Emergencies and surgery
  status: draft
  drafted: 2026-12-27
  conditions: [{ name: 'Organophosphate poisoning' }]
  specialties: [Emergency medicine, Toxicology]
  systems: [Nervous system, Respiratory system]
  stages: [Treatment]
  patients: [Adults]
  boxes:
    start: [za-poison/or1]
    at: [za-poison/or2]
    dry: [za-poison/or2]
    dbl: [za-poison/or2]
    inf: [za-poison/or2]
    wk: [za-poison/or3]
columns:
  - kind: text
    id: tx
    title: Diagram
    items:
      - { id: body, body: true, title: 'Pesticide poisoning (organophosphates)' }
  - { kind: evidence, id: ev, title: Recommendations }
  - kind: anatomy
    id: an
    title: Anatomy
    items:
      - { id: lungs, label: Lungs, latin: 'pulmones', select: ['TA98PULMONARY:male:whole'], view: front }
links:
  - { from: 'box:dry', to: lungs, type: shown-on-body }
---

```mermaid
flowchart TD
  start["Sweating, drooling, wet lungs,<br/>small pupils: wash,<br/>protect yourself"] --> at["Atropine 2 mg<br/>by vein"]
  at --> dry{"Lungs clear after<br/>3–5 minutes?"}
  dry -->|no| dbl["Double the dose"]
  dbl --> dry
  dry -->|yes| inf["Atropine infusion,<br/>slowly less"]
  inf --> wk["Watch 1–4 days: weakness of<br/>breathing can return"]
```

Point at a box to see the recommendation behind it.

Diazepam is given for agitation or seizures.
