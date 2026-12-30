---
title: "Desmopressin safety in childhood diabetes insipidus"
license: za-ndoh
diagram:
  summary: "Check formulation, breakthrough urination and response under specialist care."
  topic: Children and adolescents
  status: draft
  drafted: 2026-12-30
  conditions: [{"name": "Diabetes insipidus"}]
  specialties: ["Paediatrics", "Endocrinology"]
  systems: ["Endocrine system"]
  stages: ["Treatment", "Follow-up"]
  patients: ["Children"]
  boxes:
    n0: ["za-paediatric-2026/child-desmopressin-safety-1"]
    n1: ["za-paediatric-2026/child-desmopressin-safety-2"]
    n2: ["za-paediatric-2026/child-desmopressin-safety-3"]
    n3: ["za-paediatric-2026/child-desmopressin-safety-4"]
    n4: ["za-paediatric-2026/child-desmopressin-safety-5"]
    n5: ["za-paediatric-2026/child-desmopressin-safety-6"]
    n6: ["za-paediatric-2026/child-desmopressin-safety-7"]
    n7: ["za-paediatric-2026/child-desmopressin-safety-8"]
columns:
  - kind: text
    id: tx
    title: Diagram
    items:
      - { id: body, body: true, title: "Desmopressin safety in childhood diabetes insipidus" }
  - { kind: evidence, id: ev, title: Recommendations }
links: []
---

```mermaid
flowchart TD
    n0["Specialist treatment for<br/>central diabetes insipidus"]
    n1["Confirm the route. Oral and<br/>nasal doses differ"]
    n2{"Use the lowest effective dose.<br/>Has dilute urine or<br/>breakthrough urination returned<br/>before the next dose?"}
    n3["Review the response with the<br/>specialist team"]
    n4["Seek specialist advice before<br/>redosing because of water<br/>intoxication risk"]
    n5{"Persistent lack of response to<br/>desmopressin?"}
    n6["Reassess for a nephrogenic<br/>cause and treat the underlying<br/>disorder"]
    n7["Continue specialist monitoring"]
    n0 --> n1
    n1 --> n2
    n2 -->|"Yes"| n3
    n2 -->|"No"| n4
    n3 --> n5
    n5 -->|"Yes"| n6
    n5 -->|"No"| n7
```

Adapted for free, non-profit use from the South African National Department of Health’s *Paediatric Hospital Level Standard Treatment Guidelines*, July 2026 update. This pathway reflects South African practice.
