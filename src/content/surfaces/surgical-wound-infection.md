---
title: 'Infected surgical wound'
license: za-ndoh
diagram:
  summary: 'Opening it matters more than antibiotics.'
  topic: Emergencies and surgery
  status: draft
  drafted: 2026-12-27
  conditions: [{ name: 'Surgical wound infection' }]
  specialties: [Surgery]
  systems: [Skin]
  stages: [Treatment]
  patients: [Adults]
  boxes:
    start: [za-inf/w1]
    sys: [za-inf/w1]
    no: [za-inf/w1]
    site: [za-inf/w2]
    a: [za-inf/w2]
    b: [za-inf/w2]
    adj: [za-inf/w2, za-inf/w1]
columns:
  - kind: text
    id: tx
    title: Diagram
    items:
      - { id: body, body: true, title: 'Infected surgical wound' }
  - { kind: evidence, id: ev, title: Recommendations }
links: []
---

```mermaid
flowchart TD
  start["Red, painful wound with pus:<br/>open, drain, sample"] --> sys{"Fever or wide<br/>redness?"}
  sys -->|no| no["Wound care<br/>only"]
  sys -->|yes| site{"Bowel or genital<br/>surgery?"}
  site -->|yes| a["Ceftriaxone and<br/>metronidazole"]
  site -->|no| b["Cefazolin"]
  a --> adj["Adjust to the sample;<br/>at most 7 days"]
  b --> adj
```

Point at a box to see the recommendation behind it.

Vancomycin is used for MRSA. To prevent infection see [antibiotics before surgery](../antibiotics-before-surgery/).
