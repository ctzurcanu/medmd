---
title: 'Kidney infection'
license: za-ndoh
diagram:
  summary: 'Home or hospital, and for how long.'
  topic: Kidneys and urinary tract
  status: draft
  drafted: 2026-12-27
  conditions: [{ name: 'Pyelonephritis' }]
  specialties: [General practice, Urology, Emergency medicine]
  systems: [Urinary system]
  stages: [Treatment]
  patients: [Adults]
  boxes:
    start: none
    adm: [za-kidney/y1]
    hosp: [za-kidney/y2]
    home: [za-kidney/y2]
    b: [za-kidney/y3]
    us: [za-kidney/y3]
    end1: [za-kidney/y2]
columns:
  - kind: text
    id: tx
    title: Diagram
    items:
      - { id: body, body: true, title: 'Kidney infection' }
  - { kind: evidence, id: ev, title: Recommendations }
  - kind: anatomy
    id: an
    title: Anatomy
    items:
      - { id: kidneys, label: Kidneys, latin: 'renes', select: ['ZA:Kidney.l', 'ZA:Kidney.r'], view: back }
links:
  - { from: 'box:start', to: kidneys, type: shown-on-body }
---

```mermaid
flowchart TD
  start["Fever and flank pain:<br/>urine culture"] --> adm{"Vomiting, sepsis, pregnant, diabetes<br/>or weak kidneys?"}
  adm -->|yes| hosp["Hospital: gentamicin<br/>or ceftriaxone"]
  adm -->|no| home["Tablets by local<br/>resistance"]
  hosp --> b{"Better within<br/>72 hours?"}
  home --> b
  b -->|no| us["Ultrasound: blocked<br/>or abscess?"]
  b -->|yes| end1["7 days with ciprofloxacin,<br/>14 with others"]
```

Point at a box to see the recommendation behind it.

In pregnancy ciprofloxacin and gentamicin are usually avoided; that is general knowledge.
