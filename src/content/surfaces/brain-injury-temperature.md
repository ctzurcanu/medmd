---
title: 'Temperature control after severe brain injury'
license: cc-by-4.0
diagram:
  summary: 'Avoiding fever, and when cooling is considered.'
  topic: Emergencies and surgery
  status: draft
  drafted: 2026-12-27
  conditions: [{ name: 'Traumatic brain injury' }]
  specialties: [Intensive care, Neurosurgery]
  systems: [Nervous system]
  stages: [Treatment]
  patients: [Adults]
  boxes:
    start: [esicm-tbi-temp-2024/core]
    fev: [esicm-tbi-temp-2024/fever]
    treat: [esicm-tbi-temp-2024/fever]
    icp: [esicm-tbi-temp-2024/norm]
    keep: [esicm-tbi-temp-2024/norm, esicm-tbi-temp-2024/var]
    norm: [esicm-tbi-temp-2024/norm, esicm-tbi-temp-2024/var]
    ok: [esicm-tbi-temp-2024/cold]
    cold: [esicm-tbi-temp-2024/cold, esicm-tbi-temp-2024/dev]
    warm: [esicm-tbi-temp-2024/warm]
columns:
  - kind: text
    id: tx
    title: Diagram
    items:
      - { id: body, body: true, title: 'Temperature control after severe brain injury' }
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
  start["Severe brain injury: monitor<br/>core temperature"] --> fev{"Above 37.5 °C?"}
  fev -->|yes| treat["Find the cause and<br/>treat the fever"]
  fev -->|no| icp{"Raised intracranial<br/>pressure?"}
  treat --> icp
  icp -->|no| keep["Avoid fever and<br/>quick changes"]
  icp -->|yes| norm["Keep 36.0 to 37.5 °C along with<br/>tier 1 and 2 treatment"]
  norm --> ok{"Pressure<br/>controlled?"}
  ok -->|yes| keep
  ok -->|no| cold["Consider 36.0 °C or below,<br/>with an automatic device"]
  cold --> warm["Repeat the scan<br/>before rewarming"]
```

Point at a box to see the recommendation behind it.

An expert vote. A maker of cooling devices paid for the meeting and observed it.
