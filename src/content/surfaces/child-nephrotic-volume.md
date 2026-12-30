---
title: "Assessing circulation in childhood nephrotic syndrome"
license: za-ndoh
diagram:
  summary: "Distinguish oedema from intravascular volume status and identify referral triggers."
  topic: Children and adolescents
  status: draft
  drafted: 2026-12-30
  conditions: [{"name": "Nephrotic syndrome"}]
  specialties: ["Paediatrics", "Nephrology"]
  systems: ["Urinary system"]
  stages: ["Diagnosis", "Follow-up"]
  patients: ["Children"]
  boxes:
    n0: ["za-paediatric-2026/child-nephrotic-volume-1"]
    n1: ["za-paediatric-2026/child-nephrotic-volume-2"]
    n2: ["za-paediatric-2026/child-nephrotic-volume-3"]
    n3: ["za-paediatric-2026/child-nephrotic-volume-4"]
    n4: ["za-paediatric-2026/child-nephrotic-volume-5"]
    n5: ["za-paediatric-2026/child-nephrotic-volume-6"]
    n6: ["za-paediatric-2026/child-nephrotic-volume-7"]
columns:
  - kind: text
    id: tx
    title: Diagram
    items:
      - { id: body, body: true, title: "Assessing circulation in childhood nephrotic syndrome" }
  - { kind: evidence, id: ev, title: Recommendations }
links: []
---

```mermaid
flowchart TD
    n0["Record urine output, fluid<br/>balance and daily weight"]
    n1{"Low pressure, weak pulses or<br/>cold hands and feet?"}
    n2["Suspect low circulating volume<br/>despite oedema. Arrange<br/>immediate clinical assessment"]
    n3["Assess mucosa, blood pressure<br/>and limb perfusion together"]
    n4{"Continued weight gain or no<br/>urine output?"}
    n5["Refer for further care"]
    n6["Review ongoing losses outside<br/>the kidneys and continue close<br/>monitoring"]
    n0 --> n1
    n1 -->|"Yes"| n2
    n1 -->|"No"| n3
    n3 --> n4
    n4 -->|"Yes"| n5
    n4 -->|"No"| n6
```

Adapted for free, non-profit use from the South African National Department of Health’s *Paediatric Hospital Level Standard Treatment Guidelines*, July 2026 update. This pathway reflects South African practice.
