---
title: "Medicines for knee or hip osteoarthritis"
license: us-government-work
diagram:
  summary: "The topical and duloxetine recommendations concern the knee. Assess contraindications before selecting a medicine."
  topic: Bones, joints and pain
  status: draft
  drafted: 2026-12-30
  conditions: [{"name": "Osteoarthritis"}]
  specialties: ["Rheumatology", "Rehabilitation medicine"]
  systems: ["Musculoskeletal system"]
  stages: ["Treatment"]
  patients: ["Adults"]
  boxes:
    decision: ["va-oa-2026/r10", "va-oa-2026/r11", "va-oa-2026/r12", "va-oa-2026/r13", "va-oa-2026/r14"]
    path0: ["va-oa-2026/r10", "va-oa-2026/r11"]
    path1: ["va-oa-2026/r12"]
    path2: ["va-oa-2026/r13"]
    path3: ["va-oa-2026/r14"]
columns:
  - kind: text
    id: tx
    title: Diagram
    items:
      - { id: body, body: true, title: "Medicines for knee or hip osteoarthritis" }
  - { kind: evidence, id: ev, title: Recommendations }
links: []
---

```mermaid
flowchart TD
    decision{"Which option is being<br/>assessed?"}
    decision -->|"Topical treatment for the<br/>knee"| path0["Consider topical NSAIDs or<br/>capsaicin"]
    decision -->|"Oral treatment for either<br/>joint"| path1["Consider acetaminophen or an<br/>oral NSAID if safe"]
    decision -->|"Duloxetine for the knee"| path2["Discuss suitability and<br/>preferences"]
    decision -->|"Starting opioids"| path3["Avoid initiation, including<br/>tramadol"]
```

These options apply to the adult population described in the VA/DoD guideline. Select a box for the recommendation, its strength and the source page.
