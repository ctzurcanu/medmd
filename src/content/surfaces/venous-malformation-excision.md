---
title: "Considering excision of a venous malformation"
license: cc-by-4.0
diagram:
  summary: "Review the likelihood of complete removal without functional loss with the multidisciplinary team."
  topic: Heart and circulation
  status: draft
  drafted: 2026-12-30
  conditions: [{"name": "Venous malformation"}]
  specialties: ["Vascular surgery", "Surgery"]
  systems: ["Cardiovascular system"]
  stages: ["Treatment"]
  patients: ["Children", "Adults"]
  boxes:
    n0: ["vascern-venous/venous-malformation-excision-1"]
    n1: ["vascern-venous/venous-malformation-excision-2"]
    n2: ["vascern-venous/venous-malformation-excision-3"]
    n3: ["vascern-venous/venous-malformation-excision-4"]
    n4: ["vascern-venous/venous-malformation-excision-5"]
    n5: ["vascern-venous/venous-malformation-excision-6"]
columns:
  - kind: text
    id: tx
    title: Diagram
    items:
      - { id: body, body: true, title: "Considering excision of a venous malformation" }
  - { kind: evidence, id: ev, title: Recommendations }
links: []
---

```mermaid
flowchart TD
    n0["Symptomatic venous malformation<br/>being assessed for an<br/>intervention"]
    n1{"Small or well-demarcated lesion<br/>removable completely without<br/>functional deficit?"}
    n2["Discuss excision, especially<br/>for a suitable superficial<br/>glomuvenous lesion"]
    n3{"Is there residual fibrosis<br/>after sclerotherapy?"}
    n4["Consider whether excision could<br/>improve function or symptoms"]
    n5["Review alternatives with the<br/>team because isolated partial<br/>resection risks recurrence and<br/>morbidity"]
    n0 --> n1
    n1 -->|"Yes"| n2
    n1 -->|"No"| n3
    n3 -->|"Yes"| n4
    n3 -->|"No"| n5
```

Independent English flowchart adapted from the [working group article by Dompmartin et al.](https://doi.org/10.1097/JOVA.0000000000000064) under [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/). Decisions are selected and reworded from the text. Consult a specialist centre for individual care.
