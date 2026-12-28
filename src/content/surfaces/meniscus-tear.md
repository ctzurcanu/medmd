---
title: 'Torn meniscus after an injury'
license: cc-by-4.0
diagram:
  summary: 'Repair rather than remove.'
  topic: "Bones, joints and pain"
  status: draft
  drafted: 2026-12-28
  conditions: [{ name: 'Tibial meniscus injuries' }]
  specialties: [Orthopaedics]
  systems: [Musculoskeletal system]
  stages: [Diagnosis, Treatment]
  patients: [Adults, Adolescents]
  boxes:
    start: none
    lock: none
    now: [esska-men-2019/soon]
    mri: [esska-men-2019/mri]
    cru: [esska-men-2019/unst]
    both: [esska-men-2019/unst, esska-men-2019/leave]
    small: [esska-men-2019/leave]
    cons: [esska-men-2019/leave]
    rep: [esska-men-2019/keep, esska-men-2019/old]
    part: [esska-men-2019/part]
    reh: none
columns:
  - kind: text
    id: tx
    title: Diagram
    items:
      - { id: body, body: true, title: 'Torn meniscus after an injury' }
  - { kind: evidence, id: ev, title: Recommendations }
links: []
---

```mermaid
flowchart TD
  start["Knee twisted; pain at the joint line,<br/>swelling next day"] --> lock{"Knee cannot be<br/>straightened?"}
  lock -->|yes| now["MRI and surgeon<br/>within days"]
  lock -->|no| mri["MRI when the<br/>examination suggests a tear"]
  now --> cru{"Cruciate ligament<br/>torn too?"}
  mri --> cru
  cru -->|yes| both["Treat both<br/>together"]
  cru -->|no| small{"Small and<br/>stable?"}
  small -->|yes| cons["Physiotherapy first"]
  small -->|no| rep["Sew it, also when<br/>it is old or long"]
  rep -->|not possible| part["Remove as little<br/>as possible"]
  both --> reh["Weeks to months<br/>of training"]
  rep --> reh
```

Point at a box to see the recommendation behind it.

Signs, the locked knee, physiotherapy and training are general knowledge. Worn meniscus without injury in older people is treated without surgery first. See [cruciate ligament](../cruciate-ligament/).
