---
title: 'Dengue'
license: cdc-public-domain
diagram:
  summary: 'Warning signs decide where the patient is treated.'
  topic: Infections
  status: draft
  drafted: 2026-12-27
  conditions: [{ name: 'Dengue' }]
  specialties: [Infectious diseases, Emergency medicine, General practice]
  systems: [Cardiovascular system, Immune system]
  stages: [Treatment]
  patients: [Adults, Children]
  boxes:
    start: [cdc-dengue-2026/no]
    sev: [cdc-dengue-2026/c]
    c: [cdc-dengue-2026/c]
    warn: [cdc-dengue-2026/warn]
    b2: [cdc-dengue-2026/b2]
    risk: [cdc-dengue-2026/b1]
    b1: [cdc-dengue-2026/b1]
    a: [cdc-dengue-2026/a]
    crit: [cdc-dengue-2026/crit]
columns:
  - kind: text
    id: tx
    title: Diagram
    items:
      - { id: body, body: true, title: 'Dengue' }
  - { kind: evidence, id: ev, title: Recommendations }
links: []
---

```mermaid
flowchart TD
  start["Suspected dengue:<br/>paracetamol, no aspirin<br/>or ibuprofen"] --> sev{"Shock, severe bleeding<br/>or organ failure?"}
  sev -->|yes| c["Intensive care,<br/>fluid boluses"]
  sev -->|no| warn{"Warning signs?"}
  warn -->|yes| b2["Hospital, fluid<br/>by vein"]
  warn -->|no| risk{"Pregnant, infant, over 65<br/>or other illness?"}
  risk -->|yes| b1["Consider hospital;<br/>drinks or drip"]
  risk -->|no| a["Home, plenty to drink,<br/>daily check"]
  a --> crit["Watch closely as the<br/>fever falls"]
  b1 --> crit
```

Point at a box to see the recommendation behind it.

Warning signs are severe belly pain, repeated vomiting, fluid in the chest or belly, bleeding gums or nose, drowsiness, an enlarged liver and a rising haematocrit.
