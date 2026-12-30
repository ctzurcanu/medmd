---
title: "Menopause and long-term prevention goals"
license: us-government-work
diagram:
  summary: "Differentiate primary prevention from treatment of menopausal symptoms. Review individual risks before considering bone-directed therapy."
  topic: Sexual health
  status: draft
  drafted: 2026-12-30
  conditions: [{"name": "Menopause"}]
  specialties: ["Obstetrics and gynecology"]
  systems: ["Reproductive system"]
  stages: ["Prevention"]
  patients: ["Adults"]
  boxes:
    decision: ["va-menopause-2026/r38", "va-menopause-2026/r39", "va-menopause-2026/r31", "va-menopause-2026/r30"]
    path0: ["va-menopause-2026/r38"]
    path1: ["va-menopause-2026/r39"]
    path2: ["va-menopause-2026/r31", "va-menopause-2026/r30"]
columns:
  - kind: text
    id: tx
    title: Diagram
    items:
      - { id: body, body: true, title: "Menopause and long-term prevention goals" }
  - { kind: evidence, id: ev, title: Recommendations }
links: []
---

```mermaid
flowchart TD
    decision{"What is the proposed purpose?"}
    decision -->|"Primary stroke prevention"| path0["Avoid oral estrogen with or<br/>without a progestogen for<br/>this purpose"]
    decision -->|"Primary cardiovascular<br/>prevention"| path1["Oral hormone therapy is<br/>discouraged"]
    decision -->|"Improving bone mineral<br/>density"| path2["Review calcium intake and<br/>individual bone risk"]
```

These options apply to the adult population described in the VA/DoD guideline. Select a box for the recommendation, its strength and the source page.
