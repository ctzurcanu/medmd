---
title: "Neurological deterioration during childhood ketoacidosis"
license: za-ndoh
diagram:
  summary: "Recognise suspected cerebral oedema even after initial improvement and act before imaging."
  topic: Children and adolescents
  status: draft
  drafted: 2026-12-30
  conditions: [{"name": "Diabetic ketoacidosis"}, {"name": "Cerebral oedema"}]
  specialties: ["Paediatrics", "Endocrinology"]
  systems: ["Endocrine system"]
  stages: ["Diagnosis", "Treatment"]
  patients: ["Children"]
  boxes:
    n0: ["za-paediatric-2026/child-dka-brain-1"]
    n1: ["za-paediatric-2026/child-dka-brain-2"]
    n2: ["za-paediatric-2026/child-dka-brain-3"]
    n3: ["za-paediatric-2026/child-dka-brain-4"]
    n4: ["za-paediatric-2026/child-dka-brain-5"]
    n5: ["za-paediatric-2026/child-dka-brain-6"]
columns:
  - kind: text
    id: tx
    title: Diagram
    items:
      - { id: body, body: true, title: "Neurological deterioration during childhood ketoacidosis" }
  - { kind: evidence, id: ev, title: Recommendations }
links: []
---

```mermaid
flowchart TD
    n0["Assess neurological status at<br/>presentation and throughout<br/>treatment"]
    n1{"New headache, irritability,<br/>confusion, reduced<br/>consciousness or focal signs?"}
    n2["Suspect cerebral oedema. Start<br/>emergency treatment without<br/>waiting for CT and involve<br/>intensive care"]
    n3["Elevate the head of the bed and<br/>urgently check for<br/>hypoglycaemia"]
    n4["Evaluate thrombosis,<br/>intracranial bleeding and<br/>infection alongside treatment"]
    n5["Continue monitoring even after<br/>initial improvement,<br/>particularly during the first 4<br/>to 12 hours of treatment"]
    n0 --> n1
    n1 -->|"Yes"| n2
    n1 -->|"No"| n5
    n2 --> n3
    n3 --> n4
```

Adapted for free, non-profit use from the South African National Department of Health’s *Paediatric Hospital Level Standard Treatment Guidelines*, July 2026 update. This pathway reflects South African practice.
