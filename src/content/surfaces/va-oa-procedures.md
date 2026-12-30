---
title: "Imaging and invasive procedures in osteoarthritis"
license: us-government-work
diagram:
  summary: "These recommendations concern osteoarthritis itself. Suspected injury or another diagnosis requires its own evaluation."
  topic: Bones, joints and pain
  status: draft
  drafted: 2026-12-30
  conditions: [{"name": "Osteoarthritis"}]
  specialties: ["Rheumatology", "Rehabilitation medicine"]
  systems: ["Musculoskeletal system"]
  stages: ["Diagnosis", "Treatment"]
  patients: ["Adults"]
  boxes:
    decision: ["va-oa-2026/r1", "va-oa-2026/r24", "va-oa-2026/r25"]
    path0: ["va-oa-2026/r1"]
    path1: ["va-oa-2026/r24", "va-oa-2026/r25"]
columns:
  - kind: text
    id: tx
    title: Diagram
    items:
      - { id: body, body: true, title: "Imaging and invasive procedures in osteoarthritis" }
  - { kind: evidence, id: ev, title: Recommendations }
links: []
---

```mermaid
flowchart TD
    decision{"What clinical purpose is<br/>proposed?"}
    decision -->|"Diagnosing hip or knee<br/>osteoarthritis"| path0["Avoid routine MRI, CT or<br/>ultrasound for this purpose"]
    decision -->|"Knee pain procedures"| path1["Genicular nerve block and<br/>arterial embolization are<br/>discouraged"]
```

These options apply to the adult population described in the VA/DoD guideline. Select a box for the recommendation, its strength and the source page.
