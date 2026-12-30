---
title: "Fluid balance during childhood glomerulonephritis"
license: za-ndoh
diagram:
  summary: "Use urine output and daily weight to guide reassessment in post-streptococcal disease."
  topic: Children and adolescents
  status: draft
  drafted: 2026-12-30
  conditions: [{"name": "Post-streptococcal glomerulonephritis"}]
  specialties: ["Paediatrics", "Nephrology"]
  systems: ["Urinary system"]
  stages: ["Treatment", "Follow-up"]
  patients: ["Children"]
  boxes:
    n0: ["za-paediatric-2026/child-nephritis-fluid-review-1"]
    n1: ["za-paediatric-2026/child-nephritis-fluid-review-2"]
    n2: ["za-paediatric-2026/child-nephritis-fluid-review-3"]
    n3: ["za-paediatric-2026/child-nephritis-fluid-review-4"]
    n4: ["za-paediatric-2026/child-nephritis-fluid-review-5"]
    n5: ["za-paediatric-2026/child-nephritis-fluid-review-6"]
    n6: ["za-paediatric-2026/child-nephritis-fluid-review-7"]
    n7: ["za-paediatric-2026/child-nephritis-fluid-review-8"]
    n8: ["za-paediatric-2026/child-nephritis-fluid-review-9"]
columns:
  - kind: text
    id: tx
    title: Diagram
    items:
      - { id: body, body: true, title: "Fluid balance during childhood glomerulonephritis" }
  - { kind: evidence, id: ev, title: Recommendations }
links: []
---

```mermaid
flowchart TD
    n0["Weigh daily and record all<br/>intake and output"]
    n1{"Pulmonary oedema, unstable<br/>circulation or worsening kidney<br/>function?"}
    n2["Escalate immediately for<br/>specialist fluid management"]
    n3{"Normally hydrated without extra<br/>losses?"}
    n4{"Assess the previous 24 hours of<br/>urine output"}
    n5["Review urgently. Allow for<br/>insensible losses only and<br/>avoid potassium-containing<br/>fluids"]
    n6["Account for insensible losses<br/>and the preceding day’s urine<br/>output"]
    n7["Use normal fluid requirements<br/>if otherwise appropriate"]
    n8["Prefer oral intake when<br/>possible. Recalculate each day<br/>and monitor for deterioration"]
    n0 --> n1
    n1 -->|"Yes"| n2
    n1 -->|"No"| n3
    n3 -->|"Yes"| n4
    n3 -->|"No"| n2
    n4 -->|"None"| n5
    n4 -->|"Reduced"| n6
    n4 -->|"Normal"| n7
    n5 --> n8
    n6 --> n8
    n7 --> n8
```

Adapted for free, non-profit use from the South African National Department of Health’s *Paediatric Hospital Level Standard Treatment Guidelines*, July 2026 update. This pathway reflects South African practice.
