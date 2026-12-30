---
title: "Observation or intervention for a lymphatic malformation"
license: cc-by-4.0
diagram:
  summary: "Consider symptoms, cyst size and the relationship to vital structures after diagnostic assessment."
  topic: Heart and circulation
  status: draft
  drafted: 2026-12-30
  conditions: [{"name": "Lymphatic malformation"}]
  specialties: ["Paediatrics", "Radiology", "Surgery"]
  systems: ["Lymphatic system"]
  stages: ["Treatment"]
  patients: ["Children", "Adults"]
  boxes:
    n0: ["vascern-lymphatic/lymphatic-malformation-intervention-1"]
    n1: ["vascern-lymphatic/lymphatic-malformation-intervention-2"]
    n2: ["vascern-lymphatic/lymphatic-malformation-intervention-3"]
    n3: ["vascern-lymphatic/lymphatic-malformation-intervention-4"]
    n4: ["vascern-lymphatic/lymphatic-malformation-intervention-5"]
    n5: ["vascern-lymphatic/lymphatic-malformation-intervention-6"]
    n6: ["vascern-lymphatic/lymphatic-malformation-intervention-7"]
    n7: ["vascern-lymphatic/lymphatic-malformation-intervention-8"]
columns:
  - kind: text
    id: tx
    title: Diagram
    items:
      - { id: body, body: true, title: "Observation or intervention for a lymphatic malformation" }
  - { kind: evidence, id: ev, title: Recommendations }
links: []
---

```mermaid
flowchart TD
    n0["Stable confirmed malformation<br/>with no immediate threat to<br/>vital functions"]
    n1{"Small lesion with minimal<br/>symptoms?"}
    n2["Discuss watchful waiting after<br/>explaining the diagnosis and<br/>follow-up to the family"]
    n3{"Is the lesion predominantly<br/>macrocystic?"}
    n4["Discuss sclerotherapy and the<br/>possibility of multiple<br/>sessions"]
    n5{"Can a localised lesion be fully<br/>removed while preserving vital<br/>structures?"}
    n6["Review surgical excision with<br/>the specialist team"]
    n7["Discuss staged or combined<br/>treatment focused on symptoms<br/>and function"]
    n0 --> n1
    n1 -->|"Yes"| n2
    n1 -->|"No"| n3
    n3 -->|"Yes"| n4
    n3 -->|"No"| n5
    n5 -->|"Yes"| n6
    n5 -->|"No"| n7
```

Independent English flowchart adapted from the [working group article by Ghaffarpour et al.](https://doi.org/10.1016/j.ejmg.2022.104637) under [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/). Decisions are selected and reworded from the text. Consult a specialist centre for individual care.
