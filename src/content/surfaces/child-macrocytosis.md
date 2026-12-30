---
title: "Large red cells and anaemia in children"
license: za-ndoh
diagram:
  summary: "Evaluate vitamin deficiency and exclude important marrow disorders."
  topic: Children and adolescents
  status: draft
  drafted: 2026-12-30
  conditions: [{"name": "Megaloblastic anaemia"}]
  specialties: ["Paediatrics", "Haematology"]
  systems: ["Blood"]
  stages: ["Diagnosis"]
  patients: ["Children"]
  boxes:
    n0: ["za-paediatric-2026/child-macrocytosis-1"]
    n1: ["za-paediatric-2026/child-macrocytosis-2"]
    n2: ["za-paediatric-2026/child-macrocytosis-3"]
    n3: ["za-paediatric-2026/child-macrocytosis-4"]
    n4: ["za-paediatric-2026/child-macrocytosis-5"]
    n5: ["za-paediatric-2026/child-macrocytosis-6"]
    n6: ["za-paediatric-2026/child-macrocytosis-7"]
columns:
  - kind: text
    id: tx
    title: Diagram
    items:
      - { id: body, body: true, title: "Large red cells and anaemia in children" }
  - { kind: evidence, id: ev, title: Recommendations }
links: []
---

```mermaid
flowchart TD
    n0["High mean cell volume with<br/>anaemia"]
    n1["Check for other low cell counts<br/>and actively exclude leukaemia<br/>and aplastic anaemia"]
    n2["Review the film for large oval<br/>red cells and hypersegmented<br/>neutrophils"]
    n3["Measure vitamin B12 and red<br/>cell folate"]
    n4{"Deficiency identified?"}
    n5["Investigate the cause,<br/>including malabsorption and<br/>chronic diarrhoea"]
    n6["Reassess other causes of<br/>macrocytosis with the<br/>paediatric team"]
    n0 --> n1
    n1 --> n2
    n2 --> n3
    n3 --> n4
    n4 -->|"Yes"| n5
    n4 -->|"No"| n6
```

Adapted for free, non-profit use from the South African National Department of Health’s *Paediatric Hospital Level Standard Treatment Guidelines*, July 2026 update. This pathway reflects South African practice.
