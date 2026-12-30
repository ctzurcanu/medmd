---
title: "Support after upper limb amputation"
license: us-government-work
diagram:
  summary: "Continue screening during rehabilitation and incorporate support needs into care planning."
  topic: Bones, joints and pain
  status: draft
  drafted: 2026-12-30
  conditions: [{"name": "Upper limb amputation"}]
  specialties: ["Rehabilitation medicine"]
  systems: ["Musculoskeletal system"]
  stages: ["Screening", "Follow-up"]
  patients: ["Adults"]
  boxes:
    decision: ["va-ula-2022/r13", "va-ula-2022/r14", "va-ula-2022/r6"]
    path0: ["va-ula-2022/r13"]
    path1: ["va-ula-2022/r14"]
    path2: ["va-ula-2022/r6"]
columns:
  - kind: text
    id: tx
    title: Diagram
    items:
      - { id: body, body: true, title: "Support after upper limb amputation" }
  - { kind: evidence, id: ev, title: Recommendations }
links: []
---

```mermaid
flowchart TD
    decision{"Which rehabilitation need is<br/>being addressed?"}
    decision -->|"First visit and ongoing<br/>reviews"| path0["Screen cognition, mental<br/>health and pain"]
    decision -->|"Social support"| path1["Offer peer support"]
    decision -->|"Program design"| path2["Individualize setting and<br/>intensity"]
```

These options apply to the adult population described in the VA/DoD guideline. Select a box for the recommendation, its strength and the source page.
