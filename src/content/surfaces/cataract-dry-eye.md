---
title: 'Dry eye before cataract surgery'
license: cc-by-nc-sa-4.0
diagram:
  summary: 'Treat the surface, then measure.'
  topic: "Eyes, ears, nose and teeth"
  status: draft
  drafted: 2026-12-27
  conditions: [{ name: 'Dry eye' }, { name: 'Cataract' }]
  specialties: [Ophthalmology]
  systems: [Sense organs]
  stages: [Treatment]
  patients: [Adults, Older people]
  boxes:
    start: [ind-dryeye-2023/look]
    dry: [ind-dryeye-2023/look]
    go: none
    sev: [ind-dryeye-2023/auto]
    auto: [ind-dryeye-2023/auto]
    treat: [ind-dryeye-2023/gland]
    calm: [ind-dryeye-2023/bio]
    meas: [ind-dryeye-2023/bio]
    after: [ind-dryeye-2023/after]
columns:
  - kind: text
    id: tx
    title: Diagram
    items:
      - { id: body, body: true, title: 'Dry eye before cataract surgery' }
  - { kind: evidence, id: ev, title: Recommendations }
  - kind: anatomy
    id: an
    title: Anatomy
    items:
      - { id: eyes, label: Eyes, latin: 'bulbi oculi', select: ['LOCAL:bilateral-eyes'], view: front }
links:
  - { from: 'box:start', to: eyes, type: shown-on-body }
---

```mermaid
flowchart TD
  start["Cataract surgery planned:<br/>test for dry eye"] --> dry{"Dry<br/>eye?"}
  dry -->|no| go["Measure<br/>and operate"]
  dry -->|yes| sev{"Severe, or dry<br/>mouth too?"}
  sev -->|yes| auto["Look for autoimmune<br/>disease"]
  sev -->|no| treat["Tear drops, warm lids,<br/>treat eyelid glands"]
  auto --> treat
  treat --> calm{"Surface<br/>calm?"}
  calm -->|no| treat
  calm -->|yes| meas["Measure again,<br/>then operate"]
  meas --> after["Drops without preservative;<br/>few NSAID drops"]
  go --> after
```

Point at a box to see the recommendation behind it.

A wrong measurement on a dry eye gives the wrong lens.
