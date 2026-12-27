---
title: 'Sciatica: pain from the back into the leg'
license: cc-by-4.0
diagram:
  summary: 'Most get better in weeks without surgery.'
  topic: "Bones, joints and pain"
  status: draft
  drafted: 2026-12-27
  conditions: [{ name: 'Sciatica' }]
  specialties: [General practice, Orthopaedics, Neurosurgery]
  systems: [Musculoskeletal system, Nervous system]
  stages: [Treatment]
  patients: [Adults]
  boxes:
    start: none
    red: [saudi-lbp-2026/surg]
    now: [saudi-lbp-2026/surg]
    move: [saudi-lbp-2026/img]
    med: [saudi-lbp-2026/none, saudi-lbp-2026/gaba, saudi-lbp-2026/opi]
    risk: [saudi-lbp-2026/tool]
    phys: [saudi-lbp-2026/tool]
    ok: none
    fine: none
    mri: [saudi-lbp-2026/surg]
    op: [saudi-lbp-2026/surg]
columns:
  - kind: text
    id: tx
    title: Diagram
    items:
      - { id: body, body: true, title: 'Sciatica: pain from the back into the leg' }
  - { kind: evidence, id: ev, title: Recommendations }
  - kind: anatomy
    id: an
    title: Anatomy
    items:
      - { id: spine, label: Spine, latin: 'columna vertebralis', select: ['TA98BODY:A02.2.00.001'], view: back }
links:
  - { from: 'box:start', to: spine, type: shown-on-body }
---

```mermaid
flowchart TD
  start["Pain from the back<br/>to below the knee"] --> red{"Numb between the legs, trouble with<br/>urine, or growing weakness?"}
  red -->|yes| now["MRI and surgeon<br/>today"]
  red -->|no| move["Stay active; no picture<br/>needed now"]
  move --> med["Pain: ibuprofen type for a short time;<br/>no gabapentin, no long opioids"]
  med --> risk{"High risk of lasting<br/>pain (short test)?"}
  risk -->|yes| phys["Physiotherapy with help for<br/>worry and fear"]
  risk -->|no| ok{"Better after<br/>6–8 weeks?"}
  phys --> ok
  ok -->|yes| fine["Back to usual"]
  ok -->|no| mri["MRI; injection<br/>may help"]
  mri --> op["Surgery is a choice when<br/>pain and picture agree"]
```

Point at a box to see the recommendation behind it.

Staying active, ibuprofen, 6–8 weeks and the injection are general knowledge. For pain only in the back see [chronic low back pain](../chronic-low-back-pain/).
