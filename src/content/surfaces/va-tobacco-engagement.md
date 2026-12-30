---
title: "Engagement in tobacco treatment"
license: us-government-work
diagram:
  summary: "Distinguish strategies for bringing people into care from support during a quit attempt."
  topic: Mental health and substance use
  status: draft
  drafted: 2026-12-30
  conditions: [{"name": "Tobacco use"}, {"name": "Nicotine dependence"}]
  specialties: ["Addiction medicine", "Family medicine"]
  systems: ["Respiratory system"]
  stages: ["Treatment", "Follow-up"]
  patients: ["Adults"]
  boxes:
    decision: ["va-tobacco-2026/r30", "va-tobacco-2026/r1", "va-tobacco-2026/r13", "va-tobacco-2026/r14", "va-tobacco-2026/r31", "va-tobacco-2026/r28"]
    path0: ["va-tobacco-2026/r30", "va-tobacco-2026/r1"]
    path1: ["va-tobacco-2026/r13"]
    path2: ["va-tobacco-2026/r14", "va-tobacco-2026/r31"]
    path3: ["va-tobacco-2026/r28"]
columns:
  - kind: text
    id: tx
    title: Diagram
    items:
      - { id: body, body: true, title: "Engagement in tobacco treatment" }
  - { kind: evidence, id: ev, title: Recommendations }
links: []
---

```mermaid
flowchart TD
    decision{"What support is needed?"}
    decision -->|"Entering treatment"| path0["Reach out proactively and<br/>explore motivation"]
    decision -->|"Planning counselling"| path1["Offer at least four<br/>encounters"]
    decision -->|"Additional support"| path2["Consider text messages or<br/>incentives with standard care"]
    decision -->|"Complementary therapy alone"| path3["Avoid relying on acupuncture,<br/>mindfulness or hypnosis alone"]
```

These options apply to the adult population described in the VA/DoD guideline. Select a box for the recommendation, its strength and the source page.
