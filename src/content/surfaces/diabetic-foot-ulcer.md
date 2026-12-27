---
title: 'Diabetic foot ulcer'
license: cc-by-4.0
diagram:
  summary: 'Pressure, infection, blood flow, and when to look again.'
  topic: Hormones
  status: draft
  drafted: 2026-12-27
  conditions: [{ name: 'Diabetic foot' }]
  specialties: [Vascular surgery, Endocrinology, General practice]
  systems: [Endocrine system, Skin]
  stages: [Diagnosis, Treatment]
  patients: [Adults]
  boxes:
    start: [sbacv-foot-2023/inf, sbacv-foot-2023/pad, sbacv-foot-2023/scr]
    sev: [sbacv-foot-2023/drain]
    drain: [sbacv-foot-2023/drain]
    inf: [sbacv-foot-2023/inf, sbacv-foot-2023/xr]
    abx: [sbacv-foot-2023/inf, sbacv-foot-2023/xr]
    off: [sbacv-foot-2023/off]
    heal: [sbacv-foot-2023/rev]
    rev: [sbacv-foot-2023/rev]
    foot: [sbacv-foot-2023/scr, sbacv-foot-2023/pre]
columns:
  - kind: text
    id: tx
    title: Diagram
    items:
      - { id: body, body: true, title: 'Diabetic foot ulcer' }
  - { kind: evidence, id: ev, title: Recommendations }
links: []
---

```mermaid
flowchart TD
  start["Foot ulcer: check nerves,<br/>pulses, infection"] --> sev{"Severe infection?"}
  sev -->|yes| drain["Hospital: drain, antibiotics,<br/>then blood flow"]
  sev -->|no| inf{"Infected?"}
  inf -->|yes| abx["Antibiotic; X-ray and probe<br/>for bone infection"]
  inf -->|no| off["Take the pressure off: non-removable<br/>knee-high device;<br/>no antibiotic"]
  abx --> off
  off --> heal{"Half the size in<br/>4 to 6 weeks?"}
  heal -->|no| rev["Image the arteries; consider<br/>restoring blood flow"]
  heal -->|yes| foot["Healed: fitting shoes,<br/>regular foot checks"]
```

Point at a box to see the recommendation behind it.

People with diabetes have their feet checked at least every year. Calluses, blisters and cracks are treated before they become ulcers.
