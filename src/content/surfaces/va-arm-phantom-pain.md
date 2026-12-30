---
title: "Phantom pain after upper limb loss"
license: us-government-work
diagram:
  summary: "Distinguish prevention from temporary relief of pain already present."
  topic: Bones, joints and pain
  status: draft
  drafted: 2026-12-30
  conditions: [{"name": "Upper limb amputation"}]
  specialties: ["Rehabilitation medicine"]
  systems: ["Musculoskeletal system"]
  stages: ["Treatment"]
  patients: ["Adults"]
  boxes:
    decision: ["va-ula-2022/r5", "va-ula-2022/r9", "va-ula-2022/r10"]
    path0: ["va-ula-2022/r5"]
    path1: ["va-ula-2022/r9"]
    path2: ["va-ula-2022/r10"]
columns:
  - kind: text
    id: tx
    title: Diagram
    items:
      - { id: body, body: true, title: "Phantom pain after upper limb loss" }
  - { kind: evidence, id: ev, title: Recommendations }
links: []
---

```mermaid
flowchart TD
    decision{"What is the treatment goal?"}
    decision -->|"Short-term phantom pain<br/>relief"| path0["Consider mirror therapy"]
    decision -->|"Preventing residual or<br/>phantom pain"| path1["No specific preventive<br/>intervention is established"]
    decision -->|"Selecting a medication"| path2["No preferred drug identified"]
```

These options apply to the adult population described in the VA/DoD guideline. Select a box for the recommendation, its strength and the source page.
