---
title: "Severity assessment in an asthma attack after age five"
license: cc-by-nc-sa-4.0
diagram:
  summary: "Recognise life-threatening features before using a score to classify a paediatric attack."
  topic: Children and adolescents
  status: draft
  drafted: 2026-12-30
  conditions: [{"name": "Acute asthma"}]
  specialties: ["Paediatrics", "Emergency medicine"]
  systems: ["Respiratory system"]
  stages: ["Diagnosis"]
  patients: ["Children", "Adolescents"]
  boxes:
    n0: ["ietsi-5014/child-asthma-pulmonary-score-1"]
    n1: ["ietsi-5014/child-asthma-pulmonary-score-2"]
    n2: ["ietsi-5014/child-asthma-pulmonary-score-3"]
    n3: ["ietsi-5014/child-asthma-pulmonary-score-4"]
    n4: ["ietsi-5014/child-asthma-pulmonary-score-5"]
    n5: ["ietsi-5014/child-asthma-pulmonary-score-6"]
    n6: ["ietsi-5014/child-asthma-pulmonary-score-7"]
    n7: ["ietsi-5014/child-asthma-pulmonary-score-8"]
columns:
  - kind: text
    id: tx
    title: Diagram
    items:
      - { id: body, body: true, title: "Severity assessment in an asthma attack after age five" }
  - { kind: evidence, id: ev, title: Recommendations }
links: []
---

```mermaid
flowchart TD
    n0["Child over 5 years or<br/>adolescent with acute asthma in<br/>emergency care"]
    n1{"Confusion, bradycardia, slow<br/>breathing, hypotension, silent<br/>chest or central cyanosis?"}
    n2["Treat as life-threatening<br/>asthma and escalate emergency<br/>support immediately"]
    n3["Review oxygenation, breathing<br/>effort, auscultation and<br/>Pulmonary Score"]
    n4{"What is the Pulmonary Score?"}
    n5["Use the mild attack pathway and<br/>reassess response"]
    n6["Initiate moderate attack<br/>treatment with close<br/>reassessment"]
    n7["Begin severe attack management<br/>urgently and monitor for<br/>deterioration"]
    n0 --> n1
    n1 -->|"Yes"| n2
    n1 -->|"No"| n3
    n3 --> n4
    n4 -->|"Zero to three"| n5
    n4 -->|"Four to six"| n6
    n4 -->|"Seven to nine"| n7
```

Adapted from [EsSalud, IETSI, Peru (2023)](https://repositorio.essalud.gob.pe/handle/20.500.12959/5014) under [CC BY-NC-SA 4.0](https://creativecommons.org/licenses/by-nc-sa/4.0/). MedMD selected, translated and redrew these decisions. This draft reflects the cited Peruvian edition.
