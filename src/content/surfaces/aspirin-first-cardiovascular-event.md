---
title: 'Aspirin to prevent a first cardiovascular event'
license: uspstf
diagram:
  summary: 'When to discuss starting low-dose aspirin and how age, bleeding risk and ten-year cardiovascular risk affect that choice.'
  topic: 'Heart and circulation'
  status: draft
  drafted: 2026-12-30
  conditions: [{ name: 'Cardiovascular disease' }, { name: 'Primary prevention' }]
  specialties: [General practice, Cardiology]
  systems: [Cardiovascular system]
  stages: [Prevention]
  patients: [Adults]
  boxes:
    start: [uspstf-aspirin-cvd-2022/scope]
    already: [uspstf-aspirin-cvd-2022/existing]
    discuss: [uspstf-aspirin-cvd-2022/existing]
    age: [uspstf-aspirin-cvd-2022/older]
    avoid: [uspstf-aspirin-cvd-2022/older]
    risk: [uspstf-aspirin-cvd-2022/bleed]
    outside: [uspstf-aspirin-cvd-2022/scope]
    cv: [uspstf-aspirin-cvd-2022/choose]
    lower: [uspstf-aspirin-cvd-2022/choose]
    decide: [uspstf-aspirin-cvd-2022/choose]
    rx: [uspstf-aspirin-cvd-2022/dose]
columns:
  - kind: text
    id: tx
    title: Diagram
    items:
      - { id: body, body: true, title: 'Aspirin to prevent a first cardiovascular event' }
  - { kind: evidence, id: ev, title: Recommendations }
  - kind: anatomy
    id: an
    title: Anatomy
    items:
      - { id: heart, label: Heart, select: ['TA98HEART:male:whole'], view: front }
links:
  - { from: 'box:start', to: heart, type: shown-on-body }
  - { from: 'box:cv', to: heart, type: shown-on-body }
---

```mermaid
flowchart TD
  start["Age 40 or older, no cardiovascular<br/>disease or suggestive symptoms"] --> already{"Taking aspirin now?"}
  already -->|Yes| discuss(["Review the indication with the<br/>prescriber before any change"])
  already -->|No| age{"Age 60 or older?"}
  age -->|Yes| avoid(["Do not start for primary prevention"])
  age -->|No| risk{"Increased bleeding risk?"}
  risk -->|Yes| outside(["Outside the group considered<br/>for starting aspirin"])
  risk -->|No| cv{"Ten-year cardiovascular<br/>risk at least 10%?"}
  cv -->|No| lower(["Below the threshold for<br/>selective initiation"])
  cv -->|Yes| decide["Discuss small potential benefit,<br/>bleeding harms and preferences"]
  decide -->|If starting| rx(["81 mg once daily is reasonable"])
```

This question concerns primary prevention. Treatment after a cardiovascular event and [aspirin to prevent pre-eclampsia](../preeclampsia-aspirin/) have different indications.
