---
title: "Joint injections for persistent osteoarthritis pain"
license: us-government-work
diagram:
  summary: "For pain inadequately relieved by other treatments, the joint and proposed injection both affect the recommendation."
  topic: Bones, joints and pain
  status: draft
  drafted: 2026-12-30
  conditions: [{"name": "Osteoarthritis"}]
  specialties: ["Rheumatology", "Rehabilitation medicine"]
  systems: ["Musculoskeletal system"]
  stages: ["Treatment"]
  patients: ["Adults"]
  boxes:
    decision: ["va-oa-2026/r15", "va-oa-2026/r16", "va-oa-2026/r18", "va-oa-2026/r17"]
    path0: ["va-oa-2026/r15"]
    path1: ["va-oa-2026/r16"]
    path2: ["va-oa-2026/r18"]
    path3: ["va-oa-2026/r17"]
columns:
  - kind: text
    id: tx
    title: Diagram
    items:
      - { id: body, body: true, title: "Joint injections for persistent osteoarthritis pain" }
  - { kind: evidence, id: ev, title: Recommendations }
links: []
---

```mermaid
flowchart TD
    decision{"Which joint and injection are<br/>being considered?"}
    decision -->|"Knee, corticosteroid"| path0["Consider an intra-articular<br/>injection"]
    decision -->|"Hip, corticosteroid"| path1["Consider an image-guided<br/>joint injection"]
    decision -->|"Hip, viscosupplementation"| path2["Generally avoid"]
    decision -->|"Knee, viscosupplementation"| path3["Evidence is inconclusive"]
```

These options apply to the adult population described in the VA/DoD guideline. Select a box for the recommendation, its strength and the source page.
