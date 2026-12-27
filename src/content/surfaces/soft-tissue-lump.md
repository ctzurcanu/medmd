---
title: 'A growing lump: could it be a sarcoma?'
license: cc-by-4.0
diagram:
  summary: 'Ultrasound, biopsy and the right team.'
  topic: Cancer
  status: draft
  drafted: 2026-12-27
  conditions: [{ name: 'Soft tissue sarcoma' }]
  specialties: [Oncology, General practice, Orthopaedics]
  systems: [Musculoskeletal system]
  stages: [Diagnosis, Treatment]
  patients: [Adults]
  boxes:
    start: [bsg-sts-2024/ref]
    us: [bsg-sts-2024/ref]
    no: none
    two: [bsg-sts-2024/ref]
    core: [bsg-sts-2024/core]
    gr: [bsg-sts-2024/team, bsg-sts-2024/rt, bsg-sts-2024/low]
    rt: [bsg-sts-2024/rt, bsg-sts-2024/sur]
    op: [bsg-sts-2024/sur, bsg-sts-2024/low]
    fu: [bsg-sts-2024/fu]
columns:
  - kind: text
    id: tx
    title: Diagram
    items:
      - { id: body, body: true, title: 'A growing lump: could it be a sarcoma?' }
  - { kind: evidence, id: ev, title: Recommendations }
links: []
---

```mermaid
flowchart TD
  start["Growing or deep lump:<br/>ultrasound"] --> us{"Suspicious<br/>or unclear?"}
  us -->|no| no["Reassure; return<br/>if it grows"]
  us -->|yes| two["Sarcoma centre<br/>within 2 weeks"]
  two --> core["Core needle biopsy<br/>at the centre"]
  core --> gr{"Grade?"}
  gr -->|low| op["Operation that<br/>saves the limb"]
  gr -->|higher| rt["Radiotherapy, then<br/>operation"]
  op --> fu["Regular follow-up"]
  rt --> fu
```

Point at a box to see the recommendation behind it.

Never cut a suspicious lump out before the biopsy: a second, larger operation may be needed.
