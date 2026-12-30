---
title: "Physical support for knee and hip osteoarthritis"
license: us-government-work
diagram:
  summary: "Select the type of physical support according to the joint affected and the person’s goals."
  topic: Bones, joints and pain
  status: draft
  drafted: 2026-12-30
  conditions: [{"name": "Osteoarthritis"}]
  specialties: ["Rheumatology", "Rehabilitation medicine"]
  systems: ["Musculoskeletal system"]
  stages: ["Treatment"]
  patients: ["Adults"]
  boxes:
    decision: ["va-oa-2026/r5", "va-oa-2026/r4", "va-oa-2026/r31", "va-oa-2026/r7"]
    path0: ["va-oa-2026/r5"]
    path1: ["va-oa-2026/r4", "va-oa-2026/r31"]
    path2: ["va-oa-2026/r7"]
columns:
  - kind: text
    id: tx
    title: Diagram
    items:
      - { id: body, body: true, title: "Physical support for knee and hip osteoarthritis" }
  - { kind: evidence, id: ev, title: Recommendations }
links: []
---

```mermaid
flowchart TD
    decision{"Which function or activity<br/>need applies?"}
    decision -->|"Hip or knee symptoms"| path0["Consider a structured<br/>physical therapy program"]
    decision -->|"Knee self-management"| path1["Tailor activity and<br/>education. Consider tai chi<br/>or yoga"]
    decision -->|"Mechanical support for a knee"| path2["Consider a brace for selected<br/>patients"]
```

These options apply to the adult population described in the VA/DoD guideline. Select a box for the recommendation, its strength and the source page.
