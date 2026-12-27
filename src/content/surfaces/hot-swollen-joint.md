---
title: 'One hot, swollen joint'
license: za-ndoh
diagram:
  summary: 'Infection until proven otherwise.'
  topic: Bones, joints and pain
  status: draft
  drafted: 2026-12-27
  conditions: [{ name: 'Septic arthritis' }, { name: 'Gout' }]
  specialties: [Rheumatology, Orthopaedics, Emergency medicine]
  systems: [Musculoskeletal system]
  stages: [Diagnosis, Treatment]
  patients: [Adults]
  boxes:
    start: [za-msk/s1]
    flu: [za-msk/s1, za-msk/g2]
    cry: [za-msk/g1]
    bug: [za-msk/s3]
    gon: [za-msk/s3]
    sta: [za-msk/s2]
    dr: [za-msk/s4]
columns:
  - kind: text
    id: tx
    title: Diagram
    items:
      - { id: body, body: true, title: 'One hot, swollen joint' }
  - { kind: evidence, id: ev, title: Recommendations }
  - kind: anatomy
    id: an
    title: Anatomy
    items:
      - { id: femur, label: Thigh bone, latin: 'femur', select: ['TA98BODY:A02.5.04.001'], view: front }
links:
  - { from: 'box:start', to: femur, type: shown-on-body }
---

```mermaid
flowchart TD
  start["One hot, swollen, very<br/>painful joint"] --> flu{"Joint fluid and<br/>blood cultures"}
  flu -->|crystals, no germs| cry["Gout"]
  flu -->|pus or unclear| bug{"Gonorrhoea likely?"}
  bug -->|no| sta["Cefazolin by vein;<br/>4 weeks in all"]
  bug -->|yes| gon["Ceftriaxone for a week and<br/>azithromycin once"]
  sta --> dr["Drain the joint<br/>without delay"]
  gon --> dr
```

Point at a box to see the recommendation behind it.

Take the samples before antibiotics. See [gout](../gout/).
