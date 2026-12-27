---
title: 'Poisoning: first steps'
license: cc-by-nc-4.0
diagram:
  summary: 'Support, antidote, charcoal, and what not to do.'
  topic: Emergencies and surgery
  status: draft
  drafted: 2026-12-27
  conditions: [{ name: 'Poisoning' }]
  specialties: [Emergency medicine, Intensive care]
  systems: [Digestive system]
  stages: [Treatment]
  patients: [Adults]
  boxes:
    start: [isccm-poison-2024/abc, isccm-poison-2024/mon]
    tox: [isccm-poison-2024/tox]
    ant: [isccm-poison-2024/anti]
    hour: [isccm-poison-2024/ac]
    ac: [isccm-poison-2024/ac]
    noac: [isccm-poison-2024/ac, isccm-poison-2024/lav]
    sup: [isccm-poison-2024/bzd, isccm-poison-2024/ect]
    obs: [isccm-poison-2024/obs, isccm-poison-2024/psy]
columns:
  - kind: text
    id: tx
    title: Diagram
    items:
      - { id: body, body: true, title: 'Poisoning: first steps' }
  - { kind: evidence, id: ev, title: Recommendations }
  - kind: anatomy
    id: an
    title: Anatomy
    items:
      - { id: stomach, label: Stomach, latin: 'gaster', select: ['ZA:Stomach'] }
links:
  - { from: 'box:ac', to: stomach, type: shown-on-body }
---

```mermaid
flowchart TD
  start["Airway, breathing, circulation;<br/>ECG, glucose, blood gas"] --> tox["Work out the poison<br/>from the signs"]
  tox --> ant["Antidote as early as possible,<br/>if there is one"]
  ant --> hour{"Swallowed within<br/>the last hour?"}
  hour -->|yes| ac["Activated charcoal"]
  hour -->|no| noac["Charcoal only in selected cases;<br/>no routine washout"]
  ac --> sup["Benzodiazepine for seizures;<br/>dialysis if indicated"]
  noac --> sup
  sup --> obs["Observe 24 hours after symptoms;<br/>mental health assessment<br/>if self-harm"]
```

Point at a box to see the recommendation behind it.

Making the person vomit is not recommended.
