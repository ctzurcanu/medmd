---
title: 'Coma after cardiac arrest: will the brain recover?'
license: cc-by-4.0
diagram:
  summary: 'Wait, test, and be honest about doubt.'
  topic: Brain and nerves
  status: draft
  drafted: 2026-12-27
  conditions: [{ name: 'Hypoxic brain injury' }, { name: 'Cardiac arrest' }]
  specialties: [Intensive care, Neurology]
  systems: [Nervous system]
  stages: [Diagnosis]
  patients: [Adults]
  boxes:
    start: [ncs-arrest-2023/wait]
    sed: [ncs-arrest-2023/sed]
    w2: [ncs-arrest-2023/sed]
    rel: [ncs-arrest-2023/ssep, ncs-arrest-2023/age]
    poor: [ncs-arrest-2023/ssep]
    unc: [ncs-arrest-2023/unc, ncs-arrest-2023/long]
columns:
  - kind: text
    id: tx
    title: Diagram
    items:
      - { id: body, body: true, title: 'Coma after cardiac arrest: will the brain recover?' }
  - { kind: evidence, id: ev, title: Recommendations }
  - kind: anatomy
    id: an
    title: Anatomy
    items:
      - { id: brain, label: Brain, latin: 'encephalon', select: ['ZA:collection:Brain'], view: side }
links:
  - { from: 'box:start', to: brain, type: shown-on-body }
---

```mermaid
flowchart TD
  start["Still in coma: wait 72 hours after<br/>the heartbeat or rewarming"] --> sed{"Free of<br/>sedatives?"}
  sed -->|no| w2["Wait longer"]
  w2 --> sed
  sed -->|yes| rel{"Reliable sign, such as<br/>no N20 wave on both sides?"}
  rel -->|yes| poor["Poor outcome likely: talk<br/>with the family"]
  rel -->|no| unc["Uncertain: watch longer,<br/>recovery can take months"]
```

Point at a box to see the recommendation behind it.

Age or heart rhythm alone never decide. Other reliable signs are listed in the full guideline.
