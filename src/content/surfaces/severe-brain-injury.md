---
title: 'Severe head injury with other injuries'
license: cc-by-4.0
diagram:
  summary: 'Stop the bleeding, then save the brain.'
  topic: Emergencies and surgery
  status: draft
  drafted: 2026-12-27
  conditions: [{ name: 'Traumatic brain injury' }]
  specialties: [Emergency medicine, Neurosurgery, Intensive care]
  systems: [Nervous system]
  stages: [Treatment]
  patients: [Adults]
  boxes:
    start: [wses-tbi-2019/sbp, wses-tbi-2019/o2]
    bleed: [wses-tbi-2019/mtp]
    stop: [wses-tbi-2019/mtp, wses-tbi-2019/hb, wses-tbi-2019/plt]
    ct: none
    mass: [wses-tbi-2019/hern]
    op: [wses-tbi-2019/hern]
    icp: [wses-tbi-2019/icp]
    keep: [wses-tbi-2019/cpp, wses-tbi-2019/o2]
columns:
  - kind: text
    id: tx
    title: Diagram
    items:
      - { id: body, body: true, title: 'Severe head injury with other injuries' }
  - { kind: evidence, id: ev, title: Recommendations }
  - kind: anatomy
    id: an
    title: Anatomy
    items:
      - { id: brain, label: Brain, latin: 'encephalon', select: ['ZA:collection:Brain'], view: side }
      - { id: skull, label: Skull, latin: 'cranium', select: ['ZA:collection:Cranium'] }
links:
  - { from: 'box:start', to: brain, type: shown-on-body }
  - { from: 'box:mass', to: skull, type: shown-on-body }
---

```mermaid
flowchart TD
  start["Unconscious after injury: airway,<br/>pressure over 100, oxygen"] --> bleed{"Life-threatening<br/>bleeding?"}
  bleed -->|yes| stop["Stop it; blood 1:1:1;<br/>platelets over 50,000"]
  bleed -->|no| ct["CT of head<br/>and body"]
  stop --> ct
  ct --> mass{"Blood pressing<br/>on the brain?"}
  mass -->|yes| op["Neurosurgery at once; osmotic<br/>medicine when pupils change"]
  mass -->|no| icp["Measure brain pressure<br/>when it may rise"]
  op --> icp
  icp --> keep["Perfusion pressure 60 or more;<br/>carbon dioxide 35–40 mmHg"]
```

Point at a box to see the recommendation behind it.

Protect the neck until an injury there is excluded (general knowledge).
