---
title: 'MRSA skin infection'
license: cc-by-4.0
diagram:
  summary: 'Drain first; antibiotics only when needed.'
  topic: Skin and allergy
  status: draft
  drafted: 2026-12-27
  conditions: [{ name: 'MRSA' }, { name: 'Skin abscess' }]
  specialties: [Infectious diseases, General practice]
  systems: [Skin]
  stages: [Treatment]
  patients: [Adults]
  boxes:
    start: none
    dr: [bsac-mrsa-2021/drain]
    need: [bsac-mrsa-2021/noabx]
    none: [bsac-mrsa-2021/noabx]
    sev: none
    oral: [bsac-mrsa-2021/oral]
    iv: [bsac-mrsa-2021/sev]
columns:
  - kind: text
    id: tx
    title: Diagram
    items:
      - { id: body, body: true, title: 'MRSA skin infection' }
  - { kind: evidence, id: ev, title: Recommendations }
links: []
---

```mermaid
flowchart TD
  start{"Abscess?"} -->|yes| dr["Incision and drainage"]
  start -->|no, cellulitis| sev{"Severe?"}
  dr --> need{"5 cm or more, fever, cellulitis<br/>or weak immunity?"}
  need -->|no| none["No routine antibiotic"]
  need -->|yes| sev
  sev -->|no| oral["Clindamycin, co-trimoxazole or<br/>doxycycline by mouth"]
  sev -->|yes| iv["Vancomycin or teicoplanin by vein;<br/>or linezolid, daptomycin"]
```

Point at a box to see the recommendation behind it.

The choice depends on susceptibility tests. For infections in the blood, bone or lung see [serious MRSA infection](../mrsa-serious-infection/).
