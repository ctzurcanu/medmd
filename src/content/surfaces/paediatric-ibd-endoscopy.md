---
title: "Endoscopy for suspected inflammatory bowel disease in children"
license: cc-by-4.0
diagram:
  summary: "Plan biopsy sites and decide when a limited lower examination needs completion under Japanese guidance."
  topic: Children and adolescents
  status: draft
  drafted: 2026-12-30
  conditions: [{"name": "Inflammatory bowel disease"}]
  specialties: ["Paediatrics", "Gastroenterology"]
  systems: ["Digestive system"]
  stages: ["Diagnosis"]
  patients: ["Children", "Adolescents"]
  boxes:
    n0: ["japan-child-ibd-2025/paediatric-ibd-endoscopy-1"]
    n1: ["japan-child-ibd-2025/paediatric-ibd-endoscopy-2"]
    n2: ["japan-child-ibd-2025/paediatric-ibd-endoscopy-3"]
    n3: ["japan-child-ibd-2025/paediatric-ibd-endoscopy-4"]
    n4: ["japan-child-ibd-2025/paediatric-ibd-endoscopy-5"]
    n5: ["japan-child-ibd-2025/paediatric-ibd-endoscopy-6"]
    n6: ["japan-child-ibd-2025/paediatric-ibd-endoscopy-7"]
    n7: ["japan-child-ibd-2025/paediatric-ibd-endoscopy-8"]
columns:
  - kind: text
    id: tx
    title: Diagram
    items:
      - { id: body, body: true, title: "Endoscopy for suspected inflammatory bowel disease in children" }
  - { kind: evidence, id: ev, title: Recommendations }
links: []
---

```mermaid
flowchart TD
    n0["Child with suspected<br/>inflammatory bowel disease.<br/>Plan upper and lower endoscopy<br/>with biopsies"]
    n1["Sample the oesophagus, stomach<br/>and duodenum even without upper<br/>symptoms or visible lesions"]
    n2{"Does severe acute inflammation<br/>limit safe lower endoscopy?"}
    n3["Consider limiting the acute<br/>examination to the sigmoid<br/>colon. Complete the examination<br/>after the acute phase"]
    n4["Examine the colon and terminal<br/>ileum and take biopsies from<br/>each region"]
    n5{"Diagnosis established?"}
    n6["Use the findings for disease<br/>classification"]
    n7["Consider repeat endoscopy if<br/>the initial evaluation is<br/>inconclusive"]
    n0 --> n1
    n1 --> n2
    n2 -->|"Yes"| n3
    n2 -->|"No"| n4
    n3 --> n4
    n4 --> n5
    n5 -->|"Yes"| n6
    n5 -->|"No"| n7
```

Independent adaptation of selected text from [Kudo et al. (2025)](https://doi.org/10.1007/s00535-025-02271-7) under [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/). Decisions are condensed and reworded for this diagram.
