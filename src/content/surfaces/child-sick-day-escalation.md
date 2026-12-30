---
title: "When sick-day care for childhood diabetes needs urgent help"
license: za-ndoh
diagram:
  summary: "Check for vomiting, worsening glucose, ketones and signs of metabolic deterioration."
  topic: Children and adolescents
  status: draft
  drafted: 2026-12-30
  conditions: [{"name": "Type 1 diabetes"}]
  specialties: ["Paediatrics", "Endocrinology"]
  systems: ["Endocrine system"]
  stages: ["Treatment"]
  patients: ["Children"]
  boxes:
    n0: ["za-paediatric-2026/child-sick-day-escalation-1"]
    n1: ["za-paediatric-2026/child-sick-day-escalation-2"]
    n2: ["za-paediatric-2026/child-sick-day-escalation-3"]
    n3: ["za-paediatric-2026/child-sick-day-escalation-4"]
    n4: ["za-paediatric-2026/child-sick-day-escalation-5"]
    n5: ["za-paediatric-2026/child-sick-day-escalation-6"]
    n6: ["za-paediatric-2026/child-sick-day-escalation-7"]
columns:
  - kind: text
    id: tx
    title: Diagram
    items:
      - { id: body, body: true, title: "When sick-day care for childhood diabetes needs urgent help" }
  - { kind: evidence, id: ev, title: Recommendations }
links: []
---

```mermaid
flowchart TD
    n0["Child with diabetes becomes<br/>unwell"]
    n1{"Confusion, rapid deep<br/>breathing, severe abdominal<br/>pain, exhaustion, dehydration<br/>or severe hypoglycaemia?"}
    n2["Arrange emergency care now"]
    n3{"Persistent vomiting, heavy or<br/>ongoing urine ketones or<br/>glucose rising despite extra<br/>insulin?"}
    n4["Obtain urgent specialist<br/>medical or nursing help"]
    n5{"Is the diagnosis clear and can<br/>the family follow the sick-day<br/>plan?"}
    n6["Continue daily insulin and<br/>frequent glucose and ketone<br/>checks under the plan"]
    n0 --> n1
    n1 -->|"Yes"| n2
    n1 -->|"No"| n3
    n3 -->|"Yes"| n4
    n3 -->|"No"| n5
    n5 -->|"Yes"| n6
    n5 -->|"No"| n4
```

Adapted for free, non-profit use from the South African National Department of Health’s *Paediatric Hospital Level Standard Treatment Guidelines*, July 2026 update. This pathway reflects South African practice.
