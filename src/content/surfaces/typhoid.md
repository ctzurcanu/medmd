---
title: 'Typhoid fever'
license: za-ndoh
diagram:
  summary: 'From the blood culture to the last stool test.'
  topic: Infections
  status: draft
  drafted: 2026-12-27
  conditions: [{ name: 'Typhoid fever' }]
  specialties: [Infectious diseases]
  systems: [Digestive system, Immune system]
  stages: [Diagnosis, Treatment, Follow-up]
  patients: [Adults]
  boxes:
    start: [za-inf/y1]
    cef: [za-inf/y1]
    bet: [za-inf/y2]
    ref: [za-inf/y4]
    po: [za-inf/y2]
    st: [za-inf/y3]
    ok: [za-inf/y3]
    car: [za-inf/y3]
columns:
  - kind: text
    id: tx
    title: Diagram
    items:
      - { id: body, body: true, title: 'Typhoid fever' }
  - { kind: evidence, id: ev, title: Recommendations }
links: []
---

```mermaid
flowchart TD
  start["Long fever, typhoid suspected:<br/>cultures first"] --> cef["Ceftriaxone<br/>by vein"]
  cef --> bet{"No fever for<br/>24 hours?"}
  bet -->|yes| po["Tablets that still work,<br/>10 days in all"]
  bet -->|no, or belly pain| ref["Resistance or<br/>perforation: refer"]
  po --> st{"Two stool cultures<br/>negative?"}
  st -->|yes| ok["Back to handling<br/>food"]
  st -->|no| car["Carrier: ciprofloxacin<br/>6 weeks if sensitive"]
```

Point at a box to see the recommendation behind it.

Resistance to ciprofloxacin is increasing, so the culture decides.
