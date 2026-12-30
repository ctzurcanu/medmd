---
title: "Ketones during illness in a child with type 1 diabetes"
license: za-ndoh
diagram:
  summary: "Interpret ketones alongside glucose and food intake while continuing the sick-day plan."
  topic: Children and adolescents
  status: draft
  drafted: 2026-12-30
  conditions: [{"name": "Type 1 diabetes"}]
  specialties: ["Paediatrics", "Endocrinology"]
  systems: ["Endocrine system"]
  stages: ["Treatment"]
  patients: ["Children"]
  boxes:
    n0: ["za-paediatric-2026/child-sick-day-ketones-1"]
    n1: ["za-paediatric-2026/child-sick-day-ketones-2"]
    n2: ["za-paediatric-2026/child-sick-day-ketones-3"]
    n3: ["za-paediatric-2026/child-sick-day-ketones-4"]
    n4: ["za-paediatric-2026/child-sick-day-ketones-5"]
    n5: ["za-paediatric-2026/child-sick-day-ketones-6"]
    n6: ["za-paediatric-2026/child-sick-day-ketones-7"]
    n7: ["za-paediatric-2026/child-sick-day-ketones-8"]
columns:
  - kind: text
    id: tx
    title: Diagram
    items:
      - { id: body, body: true, title: "Ketones during illness in a child with type 1 diabetes" }
  - { kind: evidence, id: ev, title: Recommendations }
links: []
---

```mermaid
flowchart TD
    n0["Do not omit daily insulin<br/>because of illness or vomiting.<br/>Check glucose more often and<br/>test ketones"]
    n1{"Severe symptoms, heavy or<br/>persistent ketones or inability<br/>to follow the plan?"}
    n2["Obtain urgent specialist<br/>assessment"]
    n3{"Ketones present with high<br/>glucose?"}
    n4["Suspect significant insulin<br/>deficiency. Seek urgent<br/>treatment to prevent<br/>ketoacidosis"]
    n5{"Ketones with low glucose or<br/>poor intake?"}
    n6["Address hypoglycaemia promptly<br/>and review carbohydrate and<br/>fluid intake. Starvation may<br/>contribute"]
    n7["Continue monitoring and treat<br/>the underlying illness.<br/>Escalate deterioration promptly"]
    n0 --> n1
    n1 -->|"Yes"| n2
    n1 -->|"No"| n3
    n3 -->|"Yes"| n4
    n3 -->|"No"| n5
    n5 -->|"Yes"| n6
    n5 -->|"No"| n7
    n6 --> n7
```

Adapted for free, non-profit use from the South African National Department of Health’s *Paediatric Hospital Level Standard Treatment Guidelines*, July 2026 update. This pathway reflects South African practice.
