---
title: 'Pancreas and duodenum injury'
license: cc-by-4.0
diagram:
  summary: 'Finding a hidden injury, and which ones need surgery.'
  topic: Emergencies and surgery
  status: draft
  drafted: 2026-12-27
  conditions: [{ name: 'Pancreatic trauma' }]
  specialties: [Surgery, Emergency medicine]
  systems: [Digestive system]
  stages: [Diagnosis, Treatment]
  patients: [Adults]
  boxes:
    start: [wses-pancreas-trauma-2019/op]
    op: [wses-pancreas-trauma-2019/op]
    ct: [wses-pancreas-trauma-2019/ct, wses-pancreas-trauma-2019/lab]
    see: [wses-pancreas-trauma-2019/re, wses-pancreas-trauma-2019/mrcp]
    what: none
    minor: [wses-pancreas-trauma-2019/minor]
    haem: [wses-pancreas-trauma-2019/haem]
    dist: [wses-pancreas-trauma-2019/dist]
columns:
  - kind: text
    id: tx
    title: Diagram
    items:
      - { id: body, body: true, title: 'Pancreas and duodenum injury' }
  - { kind: evidence, id: ev, title: Recommendations }
  - kind: anatomy
    id: an
    title: Anatomy
    items:
      - { id: pancreas, label: Pancreas, latin: 'pancreas', select: ['ZA:Pancreas'], view: front }
      - { id: duodenum, label: Duodenum, latin: 'duodenum', select: ['ZA:Duodenum'], view: front, around: [skeletal, digestive] }
links:
  - { from: 'box:dist', to: pancreas, type: shown-on-body }
  - { from: 'box:minor', to: pancreas, type: shown-on-body }
  - { from: 'box:haem', to: duodenum, type: shown-on-body }
---

```mermaid
flowchart TD
  start{"Unstable or<br/>peritonitis?"} -->|yes| op["Operate at once"]
  start -->|no| ct["CT with contrast; repeat amylase<br/>and lipase"]
  ct --> what{"Injury<br/>found?"}
  what -->|unclear, still suspected| see["CT again in 12 to 24 hours,<br/>or MRCP"]
  see --> what
  what -->|minor, pancreas| minor["Non-operative"]
  what -->|duodenal haematoma| haem["Non-operative; consider surgery if<br/>blocked after 14 days"]
  what -->|distal duct| dist["Distal<br/>pancreatectomy"]
```

Point at a box to see the recommendation behind it.

Injuries of the proximal duct are treated in trauma centres, with a plan for each patient.
