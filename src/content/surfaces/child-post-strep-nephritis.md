---
title: "Suspected post-streptococcal nephritis in a child"
license: za-ndoh
diagram:
  summary: "Relate dark urine and swelling to recent infection and interpret the complement pattern."
  topic: Children and adolescents
  status: draft
  drafted: 2026-12-30
  conditions: [{"name": "Post-streptococcal glomerulonephritis"}]
  specialties: ["Paediatrics", "Nephrology"]
  systems: ["Urinary system"]
  stages: ["Diagnosis"]
  patients: ["Children"]
  boxes:
    n0: ["za-paediatric-2026/child-post-strep-nephritis-1"]
    n1: ["za-paediatric-2026/child-post-strep-nephritis-2"]
    n2: ["za-paediatric-2026/child-post-strep-nephritis-3"]
    n3: ["za-paediatric-2026/child-post-strep-nephritis-4"]
    n4: ["za-paediatric-2026/child-post-strep-nephritis-5"]
    n5: ["za-paediatric-2026/child-post-strep-nephritis-6"]
    n6: ["za-paediatric-2026/child-post-strep-nephritis-7"]
columns:
  - kind: text
    id: tx
    title: Diagram
    items:
      - { id: body, body: true, title: "Suspected post-streptococcal nephritis in a child" }
  - { kind: evidence, id: ev, title: Recommendations }
links: []
---

```mermaid
flowchart TD
    n0["Painless dark urine, swelling,<br/>low urine output or raised<br/>blood pressure"]
    n1["Ask about sore throat about a<br/>week ago or impetigo about<br/>three weeks ago"]
    n2["Check urine for blood, protein,<br/>abnormal red cells and casts.<br/>Assess kidney function and<br/>electrolytes"]
    n3["Review C3, C4 and streptococcal<br/>antibodies. ASO can be negative<br/>after skin infection"]
    n4{"Evidence of recent<br/>streptococcal infection with<br/>low C3 and normal C4?"}
    n5["Findings support the diagnosis.<br/>Assess fluid overload and blood<br/>pressure"]
    n6["Seek specialist advice about<br/>other causes of nephritis"]
    n0 --> n1
    n1 --> n2
    n2 --> n3
    n3 --> n4
    n4 -->|"Yes"| n5
    n4 -->|"Atypical or unclear"| n6
```

Adapted for free, non-profit use from the South African National Department of Health’s *Paediatric Hospital Level Standard Treatment Guidelines*, July 2026 update. This pathway reflects South African practice.
