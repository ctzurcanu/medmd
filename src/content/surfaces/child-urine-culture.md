---
title: "Interpreting a child’s urine culture"
license: za-ndoh
diagram:
  summary: "Use collection method and purity of growth to interpret colony counts in the South African guideline."
  topic: Children and adolescents
  status: draft
  drafted: 2026-12-30
  conditions: [{"name": "Urinary tract infection"}]
  specialties: ["Paediatrics", "Nephrology"]
  systems: ["Urinary system"]
  stages: ["Diagnosis"]
  patients: ["Children"]
  boxes:
    n0: ["za-paediatric-2026/child-urine-culture-1"]
    n1: ["za-paediatric-2026/child-urine-culture-2"]
    n2: ["za-paediatric-2026/child-urine-culture-3"]
    n3: ["za-paediatric-2026/child-urine-culture-4"]
    n4: ["za-paediatric-2026/child-urine-culture-5"]
    n5: ["za-paediatric-2026/child-urine-culture-6"]
columns:
  - kind: text
    id: tx
    title: Diagram
    items:
      - { id: body, body: true, title: "Interpreting a child’s urine culture" }
  - { kind: evidence, id: ev, title: Recommendations }
links: []
---

```mermaid
flowchart TD
    n0["In a child with suspected<br/>infection, identify how the<br/>specimen was collected"]
    n1{"Aseptic collection method?"}
    n2["Any growth meets the culture<br/>criterion"]
    n3["Look for a single organism<br/>above 10,000 colonies per mL"]
    n4["Look for pure growth above<br/>100,000 per mL or consistent<br/>pure growth down to 10,000 per<br/>mL"]
    n5["Interpret with symptoms.<br/>Asymptomatic bacteriuria alone<br/>does not require treatment"]
    n0 --> n1
    n1 -->|"Suprapubic"| n2
    n1 -->|"Catheter"| n3
    n1 -->|"Midstream"| n4
    n2 --> n5
    n3 --> n5
    n4 --> n5
```

Adapted for free, non-profit use from the South African National Department of Health’s *Paediatric Hospital Level Standard Treatment Guidelines*, July 2026 update. This pathway reflects South African practice.
