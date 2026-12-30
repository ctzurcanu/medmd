---
title: "Nonhormonal relief of hot flushes"
license: us-government-work
diagram:
  summary: "Compare nonhormonal approaches with the person’s goals. Check current product restrictions and monitoring before treatment."
  topic: Sexual health
  status: draft
  drafted: 2026-12-30
  conditions: [{"name": "Menopause"}]
  specialties: ["Obstetrics and gynecology"]
  systems: ["Reproductive system"]
  stages: ["Treatment"]
  patients: ["Adults"]
  boxes:
    decision: ["va-menopause-2026/r6", "va-menopause-2026/r9", "va-menopause-2026/r7", "va-menopause-2026/r8"]
    path0: ["va-menopause-2026/r6"]
    path1: ["va-menopause-2026/r9"]
    path2: ["va-menopause-2026/r7", "va-menopause-2026/r8"]
columns:
  - kind: text
    id: tx
    title: Diagram
    items:
      - { id: body, body: true, title: "Nonhormonal relief of hot flushes" }
  - { kind: evidence, id: ev, title: Recommendations }
links: []
---

```mermaid
flowchart TD
    decision{"Which option is being<br/>discussed?"}
    decision -->|"Psychological support"| path0["Offer cognitive behavioural<br/>therapy"]
    decision -->|"Nonhormonal medication"| path1["Discuss an SSRI, SNRI or<br/>gabapentin"]
    decision -->|"Neurokinin antagonists"| path2["Consider fezolinetant or<br/>elinzanetant"]
```

These options apply to the adult population described in the VA/DoD guideline. Select a box for the recommendation, its strength and the source page.
