---
title: 'Sudden hearing loss'
license: cc-by-4.0
diagram:
  summary: 'Confirm it fast, treat with corticosteroids and follow the hearing.'
  topic: Eyes, ears, nose and teeth
  status: draft
  drafted: 2026-12-27
  conditions: [{ name: 'Sudden sensorineural hearing loss' }]
  specialties: [Otorhinolaryngology, General practice, Emergency medicine]
  systems: [Sense organs]
  stages: [Diagnosis, Treatment, Follow-up]
  patients: [Adults]
  boxes:
    start: none
    type: [sudden-hearing-loss-br/dist]
    cond: [sudden-hearing-loss-br/dist]
    aud: [sudden-hearing-loss-br/aud]
    other: [sudden-hearing-loss-br/pres]
    look: [sudden-hearing-loss-br/pres]
    mri: [sudden-hearing-loss-br/mri, sudden-hearing-loss-br/noct, sudden-hearing-loss-br/nolab]
    cs: [sudden-hearing-loss-br/cs, sudden-hearing-loss-br/nodrug, sudden-hearing-loss-br/hbo1]
    rec: [sudden-hearing-loss-br/salv]
    salv: [sudden-hearing-loss-br/salv, sudden-hearing-loss-br/hbo2]
    fu: [sudden-hearing-loss-br/fu]
    last: [sudden-hearing-loss-br/rehab]
    rehab: [sudden-hearing-loss-br/rehab]
    fin: [sudden-hearing-loss-br/fu]
columns:
  - kind: text
    id: tx
    title: Diagram
    items:
      - { id: body, body: true, title: 'Sudden hearing loss' }
  - { kind: evidence, id: ev, title: Recommendations }
  - kind: anatomy
    id: an
    title: Anatomy
    items:
      - { id: cochlea, label: Cochlea (inner ear), latin: 'cochlea', select: ['ZA:collection:Cochlea'] }
links:
  - { from: 'box:aud', to: cochlea, type: shown-on-body }
  - { from: 'box:cs', to: cochlea, type: shown-on-body }
---

```mermaid
flowchart TD
  start["Sudden loss of hearing"] --> type{"Sensorineural?"}
  type -->|no| cond["Conductive: treat<br/>that cause"]
  type -->|yes| aud["Audiometry at once,<br/>within 14 days"]
  aud --> other{"Both ears, recurrent or<br/>neurological signs?"}
  other -->|yes| look["Look for another<br/>cause"]
  other -->|no| cs["Corticosteroids within<br/>two weeks of onset"]
  aud --> mri["MRI for disease behind the<br/>cochlea; no routine CT<br/>or blood tests"]
  cs --> rec{"Full recovery?"}
  rec -->|no| salv["Corticosteroid into the middle ear;<br/>hyperbaric oxygen is an option"]
  rec -->|yes| fu["Repeat audiometry within<br/>3 and within 6 months"]
  salv --> fu
  fu --> last{"Lasting loss or<br/>tinnitus?"}
  last -->|yes| rehab["Hearing aids, implants<br/>and other rehabilitation"]
  last -->|no| fin["Follow-up<br/>complete"]
```

Point at a box to see the recommendation behind it.

In profound loss, hyperbaric oxygen may be added from the start.
