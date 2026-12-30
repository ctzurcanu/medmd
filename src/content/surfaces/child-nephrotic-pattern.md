---
title: "Does childhood nephrotic syndrome fit minimal change disease?"
license: za-ndoh
diagram:
  summary: "Check age, urinary sediment, kidney function and complement before making a presumptive diagnosis."
  topic: Children and adolescents
  status: draft
  drafted: 2026-12-30
  conditions: [{"name": "Nephrotic syndrome"}]
  specialties: ["Paediatrics", "Nephrology"]
  systems: ["Urinary system"]
  stages: ["Diagnosis"]
  patients: ["Children"]
  boxes:
    n0: ["za-paediatric-2026/child-nephrotic-pattern-1"]
    n1: ["za-paediatric-2026/child-nephrotic-pattern-2"]
    n2: ["za-paediatric-2026/child-nephrotic-pattern-3"]
    n3: ["za-paediatric-2026/child-nephrotic-pattern-4"]
    n4: ["za-paediatric-2026/child-nephrotic-pattern-5"]
    n5: ["za-paediatric-2026/child-nephrotic-pattern-6"]
    n6: ["za-paediatric-2026/child-nephrotic-pattern-7"]
columns:
  - kind: text
    id: tx
    title: Diagram
    items:
      - { id: body, body: true, title: "Does childhood nephrotic syndrome fit minimal change disease?" }
  - { kind: evidence, id: ev, title: Recommendations }
links: []
---

```mermaid
flowchart TD
    n0["Child with heavy protein loss<br/>in urine, low albumin and<br/>oedema"]
    n1{"Congenital presentation or<br/>impaired kidney function?"}
    n2["Refer to paediatric nephrology"]
    n3{"Age two to six, normal blood<br/>pressure and normal complement?"}
    n4{"At most trace or 1+ blood on<br/>dipstick, no red cell casts and<br/>secondary causes excluded?"}
    n5["Do not assume minimal change<br/>disease. Seek specialist<br/>assessment for atypical<br/>findings"]
    n6["Minimal change disease is a<br/>reasonable working diagnosis"]
    n0 --> n1
    n1 -->|"Yes"| n2
    n1 -->|"No"| n3
    n3 -->|"Yes"| n4
    n3 -->|"No"| n5
    n4 -->|"Yes"| n6
    n4 -->|"No"| n5
```

Adapted for free, non-profit use from the South African National Department of Health’s *Paediatric Hospital Level Standard Treatment Guidelines*, July 2026 update. This pathway reflects South African practice.
