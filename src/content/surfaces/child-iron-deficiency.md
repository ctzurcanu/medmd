---
title: "Investigating suspected iron deficiency anaemia in a child"
license: za-ndoh
diagram:
  summary: "Interpret red cell indices with dietary history, blood loss and infection."
  topic: Children and adolescents
  status: draft
  drafted: 2026-12-30
  conditions: [{"name": "Iron deficiency anaemia"}]
  specialties: ["Paediatrics", "Haematology"]
  systems: ["Blood"]
  stages: ["Diagnosis"]
  patients: ["Children"]
  boxes:
    n0: ["za-paediatric-2026/child-iron-deficiency-1"]
    n1: ["za-paediatric-2026/child-iron-deficiency-2"]
    n2: ["za-paediatric-2026/child-iron-deficiency-3"]
    n3: ["za-paediatric-2026/child-iron-deficiency-4"]
    n4: ["za-paediatric-2026/child-iron-deficiency-5"]
    n5: ["za-paediatric-2026/child-iron-deficiency-6"]
columns:
  - kind: text
    id: tx
    title: Diagram
    items:
      - { id: body, body: true, title: "Investigating suspected iron deficiency anaemia in a child" }
  - { kind: evidence, id: ev, title: Recommendations }
links: []
---

```mermaid
flowchart TD
    n0["Compare haemoglobin with<br/>age-specific limits and review<br/>diet, milk intake and possible<br/>blood loss"]
    n1{"Small pale cells, low MCV and<br/>MCH and increased variation in<br/>red cell size?"}
    n2{"Is nutritional deficiency<br/>strongly suspected without<br/>another evident cause?"}
    n3["Document the response to a<br/>supervised trial of iron to<br/>support the diagnosis"]
    n4["Assess ferritin and other iron<br/>studies. Review chronic<br/>infection and investigate<br/>parasites or occult blood loss<br/>as indicated"]
    n5["Evaluate alternative causes of<br/>childhood anaemia"]
    n0 --> n1
    n1 -->|"Yes"| n2
    n1 -->|"No"| n5
    n2 -->|"Yes"| n3
    n2 -->|"Unclear"| n4
```

Adapted for free, non-profit use from the South African National Department of Health’s *Paediatric Hospital Level Standard Treatment Guidelines*, July 2026 update. This pathway reflects South African practice.
