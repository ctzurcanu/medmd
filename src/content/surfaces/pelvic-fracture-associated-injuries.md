---
title: "Associated injuries with a pelvic fracture"
license: us-government-work
diagram:
  summary: "Match urinary and rectal findings to further investigations."
  topic: Emergencies and surgery
  status: draft
  drafted: 2026-12-30
  conditions: [{ name: "Pelvic fracture" }, { name: "Bladder injury" }, { name: "Rectal injury" }]
  specialties: [Surgery, Urology, Emergency medicine]
  systems: [Urinary system, Digestive system, Musculoskeletal system]
  stages: [Diagnosis]
  patients: [Adults]
  boxes:
    start: [jts-pelvis-2026/p6-associated]
    finding: [jts-pelvis-2026/p6-associated]
    cysto: [jts-pelvis-2026/p6-bladder]
    scope: [jts-pelvis-2026/p6-rectum]
    uro: [jts-pelvis-2026/p6-urethra]
columns:
  - kind: text
    id: tx
    title: Diagram
    items:
      - { id: body, body: true, title: "Associated injuries with a pelvic fracture" }
  - { kind: evidence, id: ev, title: Recommendations }
  - kind: anatomy
    id: an
    title: Anatomy
    items:
      - { id: bladder, label: Bladder, select: ['ZA:Urinary bladder'], view: front }
links:
  - { from: 'box:cysto', to: bladder, type: shown-on-body }
---

```mermaid
flowchart TD
  start["Pelvic fracture<br/>Check for associated injuries"] --> finding{"What is found?"}
  finding -->|bloody urine| cysto["Cystography for<br/>bladder injury"]
  finding -->|rectal blood or defect| scope["Rigid or flexible<br/>proctoscopy"]
  finding -->|first catheter difficult| uro["Retrograde<br/>urethrography"]
```

Point at a box to see its supporting recommendation.

More than one investigation may be needed. Blood at the urethral opening or a high prostate should raise suspicion of urethral injury. This diagram does not address catheter insertion.
