---
title: "Possible von Willebrand disease in childhood"
license: za-ndoh
diagram:
  summary: "Recognise a mucosal bleeding pattern and plan diagnostic referral."
  topic: Children and adolescents
  status: draft
  drafted: 2026-12-30
  conditions: [{"name": "Von Willebrand disease"}]
  specialties: ["Paediatrics", "Haematology"]
  systems: ["Blood"]
  stages: ["Diagnosis"]
  patients: ["Children"]
  boxes:
    n0: ["za-paediatric-2026/child-von-willebrand-1"]
    n1: ["za-paediatric-2026/child-von-willebrand-2"]
    n2: ["za-paediatric-2026/child-von-willebrand-3"]
    n3: ["za-paediatric-2026/child-von-willebrand-4"]
    n4: ["za-paediatric-2026/child-von-willebrand-5"]
    n5: ["za-paediatric-2026/child-von-willebrand-6"]
columns:
  - kind: text
    id: tx
    title: Diagram
    items:
      - { id: body, body: true, title: "Possible von Willebrand disease in childhood" }
  - { kind: evidence, id: ev, title: Recommendations }
links: []
---

```mermaid
flowchart TD
    n0["Recurrent nose or gum bleeding,<br/>easy bruising, prolonged wound<br/>bleeding or heavy periods"]
    n1{"Active external bleeding?"}
    n2["Apply local pressure where<br/>possible and arrange care<br/>according to severity. Avoid<br/>aspirin and NSAIDs"]
    n3["Refer all suspected cases to a<br/>specialist bleeding disorders<br/>centre"]
    n4["Assess von Willebrand factor<br/>antigen and function alongside<br/>factor VIII activity"]
    n5["Review reduced levels or<br/>activity with the specialist<br/>team for diagnosis and<br/>treatment planning"]
    n0 --> n1
    n1 -->|"Yes"| n2
    n1 -->|"No"| n3
    n2 --> n3
    n3 --> n4
    n4 --> n5
```

Adapted for free, non-profit use from the South African National Department of Health’s *Paediatric Hospital Level Standard Treatment Guidelines*, July 2026 update. This pathway reflects South African practice.
