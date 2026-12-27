---
title: 'Infected drip or central line'
license: za-ndoh
diagram:
  summary: 'Take it out, and when to give antibiotics.'
  topic: Infections
  status: draft
  drafted: 2026-12-27
  conditions: [{ name: 'Catheter-related infection' }]
  specialties: [Infectious diseases, Internal medicine]
  systems: [Cardiovascular system, Immune system]
  stages: [Diagnosis, Treatment]
  patients: [Adults]
  boxes:
    start: [za-inf/c1]
    ill: [za-inf/c2]
    loc: [za-inf/c1]
    sm: [za-inf/c1]
    clin: [za-inf/c1]
    cen: [za-inf/c2, za-inf/c3]
    bug: [za-inf/c4]
    two: [za-inf/c4]
    sho: [za-inf/c3]
columns:
  - kind: text
    id: tx
    title: Diagram
    items:
      - { id: body, body: true, title: 'Infected drip or central line' }
  - { kind: evidence, id: ev, title: Recommendations }
links: []
---

```mermaid
flowchart TD
  start["Redness or fever with a drip<br/>or central line: remove it"] --> ill{"Fever or<br/>unwell?"}
  ill -->|no| loc{"Large, tender<br/>redness?"}
  loc -->|no| sm["No antibiotic"]
  loc -->|yes| clin["Clindamycin<br/>5 days"]
  ill -->|yes| cen["Blood cultures, then<br/>antibiotic by vein"]
  cen --> bug{"Staphylococcus aureus<br/>or candida?"}
  bug -->|yes| two["2 weeks after the first<br/>negative culture"]
  bug -->|no| sho["Until 2–3 days after<br/>the fever"]
```

Point at a box to see the recommendation behind it.

With Staphylococcus aureus in the blood, think of the [heart valves](../infective-endocarditis/).
