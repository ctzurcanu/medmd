---
title: 'Endoscopy with blood thinners'
license: cc-by-nc-4.0
diagram:
  summary: 'What to stop, and when.'
  topic: Digestive system
  status: draft
  drafted: 2026-12-27
  conditions: [{ name: 'Use of anticoagulants' }]
  specialties: [Gastroenterology, Cardiology]
  systems: [Digestive system, Blood]
  stages: [Treatment]
  patients: [Adults]
  boxes:
    start: [bsg-endo-antithromb-2021/asa]
    risk: none
    low: [bsg-endo-antithromb-2021/low, bsg-endo-antithromb-2021/lowar, bsg-endo-antithromb-2021/lodoac]
    clot: [bsg-endo-antithromb-2021/p2y]
    call: none
    drug: [bsg-endo-antithromb-2021/p2y, bsg-endo-antithromb-2021/inr, bsg-endo-antithromb-2021/doac]
    cl: [bsg-endo-antithromb-2021/p2y]
    wa: [bsg-endo-antithromb-2021/inr]
    do: [bsg-endo-antithromb-2021/doac]
    back: [bsg-endo-antithromb-2021/back]
columns:
  - kind: text
    id: tx
    title: Diagram
    items:
      - { id: body, body: true, title: 'Endoscopy with blood thinners' }
  - { kind: evidence, id: ev, title: Recommendations }
links: []
---

```mermaid
flowchart TD
  start["Endoscopy planned; aspirin<br/>goes on"] --> risk{"High risk of bleeding,<br/>such as polyp removal?"}
  risk -->|no| low["Go on; leave out only the morning<br/>dose of a direct anticoagulant"]
  risk -->|yes| clot{"High risk of clots, such as<br/>new stent or metal valve?"}
  clot -->|yes| call["Ask the<br/>heart doctor"]
  clot -->|no| drug{"Which<br/>medicine?"}
  drug -->|clopidogrel type| cl["Stop 7 days<br/>before"]
  drug -->|warfarin| wa["Stop 5 days before;<br/>INR under 1.5"]
  drug -->|direct| do["Last dose 3 days<br/>before"]
  cl --> back["Begin again within<br/>2–3 days"]
  wa --> back
  do --> back
```

Point at a box to see the recommendation behind it.

Dabigatran with weak kidneys: last dose 5 days before. Stopping warfarin 5 days before and the examples of risk are general knowledge.
