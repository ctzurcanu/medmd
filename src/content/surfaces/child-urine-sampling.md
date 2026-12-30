---
title: "Collecting urine from a child with suspected infection"
license: za-ndoh
diagram:
  summary: "Choose a specimen suitable for culture when a bag screen suggests infection."
  topic: Children and adolescents
  status: draft
  drafted: 2026-12-30
  conditions: [{"name": "Urinary tract infection"}]
  specialties: ["Paediatrics", "Nephrology"]
  systems: ["Urinary system"]
  stages: ["Diagnosis"]
  patients: ["Children"]
  boxes:
    n0: ["za-paediatric-2026/child-urine-sampling-1"]
    n1: ["za-paediatric-2026/child-urine-sampling-2"]
    n2: ["za-paediatric-2026/child-urine-sampling-3"]
    n3: ["za-paediatric-2026/child-urine-sampling-4"]
    n4: ["za-paediatric-2026/child-urine-sampling-5"]
    n5: ["za-paediatric-2026/child-urine-sampling-6"]
    n6: ["za-paediatric-2026/child-urine-sampling-7"]
columns:
  - kind: text
    id: tx
    title: Diagram
    items:
      - { id: body, body: true, title: "Collecting urine from a child with suspected infection" }
  - { kind: evidence, id: ev, title: Recommendations }
links: []
---

```mermaid
flowchart TD
    n0["Suspected urinary infection or<br/>unexplained fever"]
    n1{"Only a bag sample available?"}
    n2["Use for screening only. White<br/>cells, nitrites or blood<br/>require a fresh aseptic<br/>specimen"]
    n3{"Is the child acutely ill and<br/>under two, or too small to<br/>cooperate?"}
    n4["Use in-and-out catheterisation<br/>or suprapubic aspiration by<br/>trained staff"]
    n5["Obtain a midstream clean catch<br/>in a cooperative older child"]
    n6["Send the aseptic specimen for<br/>microscopy, culture and<br/>susceptibility testing"]
    n0 --> n1
    n1 -->|"Yes"| n2
    n1 -->|"No"| n3
    n2 --> n3
    n3 -->|"Yes"| n4
    n3 -->|"Other"| n5
    n4 --> n6
    n5 --> n6
```

Adapted for free, non-profit use from the South African National Department of Health’s *Paediatric Hospital Level Standard Treatment Guidelines*, July 2026 update. This pathway reflects South African practice.
