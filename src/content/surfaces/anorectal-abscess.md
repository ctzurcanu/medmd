---
title: 'Abscess near the anus'
license: cc-by-4.0
diagram:
  summary: 'Drain it, and when antibiotics are needed.'
  topic: Emergencies and surgery
  status: draft
  drafted: 2026-12-27
  conditions: [{ name: 'Anorectal abscess' }]
  specialties: [Surgery, Emergency medicine]
  systems: [Digestive system]
  stages: [Diagnosis, Treatment]
  patients: [Adults]
  boxes:
    start: none
    sep: [wses-anorectal-2021/time]
    now: [wses-anorectal-2021/drain, wses-anorectal-2021/time, wses-anorectal-2021/abx]
    small: [wses-anorectal-2021/out]
    out: [wses-anorectal-2021/out, wses-anorectal-2021/drain]
    soon: [wses-anorectal-2021/drain]
    fis: [wses-anorectal-2021/noprobe]
    leave: [wses-anorectal-2021/noprobe]
    low: [wses-anorectal-2021/low]
columns:
  - kind: text
    id: tx
    title: Diagram
    items:
      - { id: body, body: true, title: 'Abscess near the anus' }
  - { kind: evidence, id: ev, title: Recommendations }
  - kind: anatomy
    id: an
    title: Anatomy
    items:
      - { id: sacrum, label: Sacrum, latin: 'os sacrum', select: ['ZA:Sacrum'], view: back }
links:
  - { from: 'box:start', to: sacrum, type: shown-on-body }
---

```mermaid
flowchart TD
  start["Painful swelling<br/>near the anus"] --> sep{"Sepsis?"}
  sep -->|yes| now["Urgent drainage<br/>+ antibiotics"]
  sep -->|no| small{"Small, and<br/>person is fit?"}
  small -->|yes| out["Drain as an<br/>outpatient"]
  small -->|no| soon["Drain in<br/>hospital"]
  now --> fis{"Obvious fistula?"}
  out --> fis
  soon --> fis
  fis -->|no| leave["Do not probe"]
  fis -->|low, no sphincter muscle| low["Open it at the<br/>same time"]
```

Point at a box to see the recommendation behind it.

Antibiotics are also given with infection of the surrounding tissue or weak immunity. An obvious fistula that involves muscle is not cut open at this operation.
