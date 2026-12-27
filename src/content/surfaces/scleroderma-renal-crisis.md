---
title: 'Scleroderma renal crisis'
license: cc-by-nc-4.0
diagram:
  summary: 'ACE inhibitor in every case, and what follows.'
  topic: Kidneys and urinary tract
  status: draft
  drafted: 2026-12-27
  conditions: [{ name: 'Scleroderma renal crisis' }]
  specialties: [Nephrology, Rheumatology]
  systems: [Urinary system]
  stages: [Treatment]
  patients: [Adults]
  boxes:
    start: none
    sure: [bsr-ssc-2024/biop]
    biop: [bsr-ssc-2024/biop]
    ace: [bsr-ssc-2024/acei, bsr-ssc-2024/gc]
    bp: [bsr-ssc-2024/bp]
    add: [bsr-ssc-2024/bp]
    rrt: [bsr-ssc-2024/rrt]
    dial: [bsr-ssc-2024/rrt]
    tx: [bsr-ssc-2024/tx]
    mon: [bsr-ssc-2024/acei]
columns:
  - kind: text
    id: tx
    title: Diagram
    items:
      - { id: body, body: true, title: 'Scleroderma renal crisis' }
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
  start["Systemic sclerosis with acute kidney<br/>injury and new hypertension"] --> ace["ACE inhibitor at once, up to the<br/>maximum dose; keep<br/>steroids minimal"]
  start --> sure{"Diagnosis<br/>uncertain?"}
  sure -->|yes| biop["Consider<br/>kidney biopsy"]
  ace --> bp{"Pressure<br/>controlled?"}
  bp -->|no| add["Add other blood<br/>pressure drugs"]
  bp -->|yes| rrt{"Dialysis needed?"}
  add --> rrt
  rrt -->|no| mon["Continue the<br/>ACE inhibitor"]
  rrt -->|yes| dial["Haemofiltration or peritoneal<br/>dialysis at first"]
  dial --> tx["No recovery after 12 months:<br/>consider transplant"]
```

Point at a box to see the recommendation behind it.


