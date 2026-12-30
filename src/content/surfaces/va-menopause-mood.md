---
title: "Mood and cognitive symptoms around menopause"
license: us-government-work
diagram:
  summary: "Match the symptom and reproductive stage to the intervention. Assess psychiatric illness separately."
  topic: Sexual health
  status: draft
  drafted: 2026-12-30
  conditions: [{"name": "Menopause"}]
  specialties: ["Obstetrics and gynecology"]
  systems: ["Reproductive system"]
  stages: ["Treatment"]
  patients: ["Adults"]
  boxes:
    decision: ["va-menopause-2026/r14", "va-menopause-2026/r15", "va-menopause-2026/r17", "va-menopause-2026/r16", "va-menopause-2026/r20"]
    path0: ["va-menopause-2026/r14", "va-menopause-2026/r15"]
    path1: ["va-menopause-2026/r17", "va-menopause-2026/r16"]
    path2: ["va-menopause-2026/r20"]
columns:
  - kind: text
    id: tx
    title: Diagram
    items:
      - { id: body, body: true, title: "Mood and cognitive symptoms around menopause" }
  - { kind: evidence, id: ev, title: Recommendations }
links: []
---

```mermaid
flowchart TD
    decision{"Which symptoms are being<br/>addressed?"}
    decision -->|"Depression or anxiety"| path0["Offer cognitive behavioural<br/>therapy or mindfulness-based<br/>stress reduction"]
    decision -->|"Depressive symptoms"| path1["Consider exercise. In<br/>perimenopause discuss hormone<br/>eligibility"]
    decision -->|"Cognitive symptoms alone"| path2["Avoid hormone treatment<br/>solely for cognition"]
```

These options apply to the adult population described in the VA/DoD guideline. Select a box for the recommendation, its strength and the source page.
