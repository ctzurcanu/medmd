---
title: "Hypertension and weight management"
license: us-government-work
diagram:
  summary: "Apply the weight-related options according to clinical eligibility alongside measures for blood pressure control."
  topic: Heart and circulation
  status: draft
  drafted: 2026-12-30
  conditions: [{"name": "Hypertension"}]
  specialties: ["Cardiology", "Family medicine"]
  systems: ["Cardiovascular system"]
  stages: ["Treatment"]
  patients: ["Adults"]
  boxes:
    decision: ["va-htn-2026/r19", "va-htn-2026/r15", "va-htn-2026/r16", "va-htn-2026/r17"]
    path0: ["va-htn-2026/r19"]
    path1: ["va-htn-2026/r15", "va-htn-2026/r16"]
    path2: ["va-htn-2026/r17"]
columns:
  - kind: text
    id: tx
    title: Diagram
    items:
      - { id: body, body: true, title: "Hypertension and weight management" }
  - { kind: evidence, id: ev, title: Recommendations }
links: []
---

```mermaid
flowchart TD
    decision{"What support is relevant?"}
    decision -->|"Diet and physical activity"| path0["Combine under 2300 mg sodium<br/>daily with over 120 activity<br/>minutes each week"]
    decision -->|"Overweight or obesity"| path1["Discuss weight loss and<br/>suitability for GLP-1 therapy"]
    decision -->|"Selected adults with obesity"| path2["Consider bariatric assessment"]
```

These options apply to the adult population described in the VA/DoD guideline. Select a box for the recommendation, its strength and the source page.
