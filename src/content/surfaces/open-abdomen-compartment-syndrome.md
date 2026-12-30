---
title: "Deterioration with a temporary abdominal closure"
license: us-government-work
diagram:
  summary: "Consider concealed bleeding and raised abdominal pressure even if drainage has not increased."
  topic: Emergencies and surgery
  status: draft
  drafted: 2026-12-30
  conditions: [{ name: "Open abdomen" }, { name: "Abdominal compartment syndrome" }]
  specialties: [Surgery, Intensive care]
  systems: [Digestive system, Urinary system, Cardiovascular system]
  stages: [Diagnosis]
  patients: [Adults]
  boxes:
    start: [jts-negative-pressure-wound-2025/p11-bleeding]
    bleed: [jts-negative-pressure-wound-2025/p11-bleeding]
    signs: [jts-negative-pressure-wound-2025/p11-signs]
    pressure: [jts-negative-pressure-wound-2025/p11-pressure]
    high: [jts-negative-pressure-wound-2025/p11-pressure]
    warn: [jts-negative-pressure-wound-2025/p11-pressure]
columns:
  - kind: text
    id: tx
    title: Diagram
    items:
      - { id: body, body: true, title: "Deterioration with a temporary abdominal closure" }
  - { kind: evidence, id: ev, title: Recommendations }
  - kind: anatomy
    id: an
    title: Anatomy
    items:
      - { id: bladder, label: Bladder, select: ['ZA:Urinary bladder'], view: front }
links:
  - { from: 'box:pressure', to: bladder, type: shown-on-body }
---

```mermaid
flowchart TD
  start["Open abdomen with temporary closure<br/>during critical care transport"] --> bleed["Monitor circulation and urine output<br/>Consider hidden bleeding"]
  bleed --> signs{"Clinical concern for<br/>abdominal compartment syndrome?"}
  signs -->|yes| pressure["Measure intra-abdominal pressure<br/>using bladder pressure"]
  signs -->|no| bleed
  pressure --> high{"Above 20 mmHg?"}
  high -->|yes| warn["Possible abdominal<br/>compartment syndrome"]
  high -->|no| bleed
```

Point at a box to see its supporting recommendation.

The Critical Care Air Transport Team (CCATT) lists hypotension, low urine output, rising peak pressure on volume control and falling tidal volume on pressure control as warning signs. Pressure alone does not establish the diagnosis.
