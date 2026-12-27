---
title: 'Paraffin or methanol swallowed'
license: za-ndoh
diagram:
  summary: 'Two common liquids with different dangers.'
  topic: Emergencies and surgery
  status: draft
  drafted: 2026-12-27
  conditions: [{ name: 'Hydrocarbon poisoning' }, { name: 'Methanol poisoning' }]
  specialties: [Emergency medicine, Toxicology]
  systems: [Respiratory system, Nervous system]
  stages: [Treatment]
  patients: [Adults]
  boxes:
    start: [za-poison/hc, za-poison/me]
    w: [za-poison/hc, za-poison/me]
    hc: [za-poison/hc]
    lung: [za-poison/hc]
    me: [za-poison/me]
    dial: [za-poison/me]
columns:
  - kind: text
    id: tx
    title: Diagram
    items:
      - { id: body, body: true, title: 'Paraffin or methanol swallowed' }
  - { kind: evidence, id: ev, title: Recommendations }
  - kind: anatomy
    id: an
    title: Anatomy
    items:
      - { id: lungs, label: Lungs, latin: 'pulmones', select: ['TA98PULMONARY:male:whole'], view: front }
      - { id: eyes, label: Eyes, latin: 'bulbi oculi', select: ['LOCAL:bilateral-eyes'], view: front }
links:
  - { from: 'box:lung', to: lungs, type: shown-on-body }
  - { from: 'box:me', to: eyes, type: shown-on-body }
---

```mermaid
flowchart TD
  start["Poisonous liquid<br/>swallowed"] --> w{"Which?"}
  w -->|paraffin, petrol| hc["Wash the skin; no vomiting,<br/>no charcoal"]
  hc --> lung["Watch the lungs;<br/>oxygen if needed"]
  w -->|methanol| me["Ethanol as antidote with<br/>acidosis or poor vision"]
  me --> dial["Assess urgently<br/>for dialysis"]
```

Point at a box to see the recommendation behind it.

Methanol first looks like being drunk; the damage shows after 12 to 24 hours.
