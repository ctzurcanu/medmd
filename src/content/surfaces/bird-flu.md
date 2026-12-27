---
title: 'Suspected bird flu in a person'
license: cdc-public-domain
diagram:
  summary: 'Treat before the result.'
  topic: Lungs and breathing
  status: draft
  drafted: 2026-12-27
  conditions: [{ name: 'Avian influenza' }]
  specialties: [Infectious diseases, Emergency medicine]
  systems: [Respiratory system]
  stages: [Diagnosis, Treatment]
  patients: [Adults, Adolescents]
  boxes:
    start: none
    adm: [cdc-novel-flu-2025/out, cdc-novel-flu-2025/hos]
    out: [cdc-novel-flu-2025/out]
    weak: [cdc-novel-flu-2025/comb]
    bal: [cdc-novel-flu-2025/comb]
    five: [cdc-novel-flu-2025/out]
    hos: [cdc-novel-flu-2025/hos, cdc-novel-flu-2025/samp, cdc-novel-flu-2025/comb]
    abs: [cdc-novel-flu-2025/iv]
    per: [cdc-novel-flu-2025/iv]
    cont: [cdc-novel-flu-2025/hos]
columns:
  - kind: text
    id: tx
    title: Diagram
    items:
      - { id: body, body: true, title: 'Suspected bird flu in a person' }
  - { kind: evidence, id: ev, title: Recommendations }
  - kind: anatomy
    id: an
    title: Anatomy
    items:
      - { id: lungs, label: Lungs, latin: 'pulmones', select: ['TA98PULMONARY:male:whole'], view: front }
links:
  - { from: 'box:hos', to: lungs, type: shown-on-body }
---

```mermaid
flowchart TD
  start["Contact with infected birds or animals,<br/>and red eyes or<br/>breathing symptoms"] --> adm{"Needs hospital?"}
  adm -->|no| out["Test, and oseltamivir<br/>at once"]
  out --> weak{"Weak immune<br/>system?"}
  weak -->|yes| bal["Consider adding<br/>baloxavir"]
  weak -->|no| five["Twice a day<br/>for 5 days"]
  adm -->|yes| hos["Oseltamivir at once; lower airway<br/>samples; consider baloxavir"]
  hos --> abs{"Can absorb it?"}
  abs -->|no| per["Peramivir<br/>by vein"]
  abs -->|yes| cont["5 days or longer,<br/>by the course"]
```

Point at a box to see the recommendation behind it.

Report every suspected case to the public health service. Contacts are covered by other CDC guidance.
