---
title: "Laboratory assessment of childhood haemophilia"
license: za-ndoh
diagram:
  summary: "Use factor studies to characterise haemophilia and recognise when to check for inhibitors."
  topic: Children and adolescents
  status: draft
  drafted: 2026-12-30
  conditions: [{"name": "Haemophilia A"}, {"name": "Haemophilia B"}]
  specialties: ["Paediatrics", "Haematology"]
  systems: ["Blood"]
  stages: ["Diagnosis"]
  patients: ["Children"]
  boxes:
    n0: ["za-paediatric-2026/child-haemophilia-tests-1"]
    n1: ["za-paediatric-2026/child-haemophilia-tests-2"]
    n2: ["za-paediatric-2026/child-haemophilia-tests-3"]
    n3: ["za-paediatric-2026/child-haemophilia-tests-4"]
    n4: ["za-paediatric-2026/child-haemophilia-tests-5"]
    n5: ["za-paediatric-2026/child-haemophilia-tests-6"]
    n6: ["za-paediatric-2026/child-haemophilia-tests-7"]
    n7: ["za-paediatric-2026/child-haemophilia-tests-8"]
columns:
  - kind: text
    id: tx
    title: Diagram
    items:
      - { id: body, body: true, title: "Laboratory assessment of childhood haemophilia" }
  - { kind: evidence, id: ev, title: Recommendations }
links: []
---

```mermaid
flowchart TD
    n0["For baseline evaluation, check<br/>blood count, INR and activated<br/>partial thromboplastin time"]
    n1{"Isolated prolonged clotting<br/>time on the aPTT test?"}
    n2["Arrange correction studies and<br/>factor VIII and IX activity<br/>measurements"]
    n3["Review ongoing clinical<br/>suspicion with haematology"]
    n4["Use factor results to<br/>distinguish factor VIII from<br/>factor IX deficiency"]
    n5{"Poor response to replacement or<br/>previous inhibitors?"}
    n6["Request inhibitor testing with<br/>a Bethesda or Nijmegen assay<br/>through haematology"]
    n7["Continue specialised<br/>haemophilia follow-up"]
    n0 --> n1
    n1 -->|"Yes"| n2
    n1 -->|"No or uncertain"| n3
    n2 --> n4
    n4 --> n5
    n5 -->|"Yes"| n6
    n5 -->|"No"| n7
```

Adapted for free, non-profit use from the South African National Department of Health’s *Paediatric Hospital Level Standard Treatment Guidelines*, July 2026 update. This pathway reflects South African practice.
