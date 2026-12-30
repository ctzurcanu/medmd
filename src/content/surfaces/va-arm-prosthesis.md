---
title: "Prosthesis after unilateral upper limb loss"
license: us-government-work
diagram:
  summary: "Consider the level and side of limb loss before applying the recommendation for a powered prosthesis."
  topic: Bones, joints and pain
  status: draft
  drafted: 2026-12-30
  conditions: [{"name": "Upper limb amputation"}]
  specialties: ["Rehabilitation medicine"]
  systems: ["Musculoskeletal system"]
  stages: ["Treatment"]
  patients: ["Adults"]
  boxes:
    decision: ["va-ula-2022/r7", "va-ula-2022/r8", "va-ula-2022/r12"]
    path0: ["va-ula-2022/r7"]
    path1: ["va-ula-2022/r8"]
    path2: ["va-ula-2022/r12"]
columns:
  - kind: text
    id: tx
    title: Diagram
    items:
      - { id: body, body: true, title: "Prosthesis after unilateral upper limb loss" }
  - { kind: evidence, id: ev, title: Recommendations }
links: []
---

```mermaid
flowchart TD
    decision{"Which prosthetic decision is<br/>being made?"}
    decision -->|"Amputation through or above<br/>the wrist"| path0["Consider a body-powered or<br/>externally powered prosthesis"]
    decision -->|"Components or control<br/>strategy"| path1["No preferred design is<br/>established"]
    decision -->|"Assessment instrument"| path2["No particular test determines<br/>candidacy"]
```

These options apply to the adult population described in the VA/DoD guideline. Select a box for the recommendation, its strength and the source page.
