---
title: "Long-term care for a child with haemophilia"
license: za-ndoh
diagram:
  summary: "Plan specialist follow-up, precautions, family education and home treatment."
  topic: Children and adolescents
  status: draft
  drafted: 2026-12-30
  conditions: [{"name": "Haemophilia A"}, {"name": "Haemophilia B"}]
  specialties: ["Paediatrics", "Haematology"]
  systems: ["Blood"]
  stages: ["Prevention", "Follow-up"]
  patients: ["Children"]
  boxes:
    n0: ["za-paediatric-2026/child-haemophilia-support-1"]
    n1: ["za-paediatric-2026/child-haemophilia-support-2"]
    n2: ["za-paediatric-2026/child-haemophilia-support-3"]
    n3: ["za-paediatric-2026/child-haemophilia-support-4"]
    n4: ["za-paediatric-2026/child-haemophilia-support-5"]
    n5: ["za-paediatric-2026/child-haemophilia-support-6"]
    n6: ["za-paediatric-2026/child-haemophilia-support-7"]
columns:
  - kind: text
    id: tx
    title: Diagram
    items:
      - { id: body, body: true, title: "Long-term care for a child with haemophilia" }
  - { kind: evidence, id: ev, title: Recommendations }
links: []
---

```mermaid
flowchart TD
    n0["Arrange multidisciplinary<br/>haemophilia centre review at<br/>least every six months"]
    n1["Educate the family about joint<br/>pain or tingling as possible<br/>early bleeding"]
    n2["Arrange medical identification,<br/>dental care and registry<br/>enrolment in South Africa"]
    n3["Review activity and medicines.<br/>Avoid contact sport, aspirin<br/>and other NSAIDs"]
    n4{"Eligible for factor<br/>prophylaxis?"}
    n5["Assess caregiver training and<br/>feasibility of home treatment<br/>with the treatment centre"]
    n6["Continue individual specialist<br/>follow-up"]
    n0 --> n1
    n1 --> n2
    n2 --> n3
    n3 --> n4
    n4 -->|"Yes"| n5
    n4 -->|"No"| n6
```

Adapted for free, non-profit use from the South African National Department of Health’s *Paediatric Hospital Level Standard Treatment Guidelines*, July 2026 update. This pathway reflects South African practice.
