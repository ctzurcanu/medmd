---
title: "Coagulation review in venous malformations"
license: cc-by-4.0
diagram:
  summary: "Interpret D-dimer alongside fibrinogen, symptoms and upcoming procedures in specialist care."
  topic: Heart and circulation
  status: draft
  drafted: 2026-12-30
  conditions: [{"name": "Venous malformation"}]
  specialties: ["Vascular surgery", "Haematology"]
  systems: ["Cardiovascular system"]
  stages: ["Diagnosis", "Treatment"]
  patients: ["Children", "Adults"]
  boxes:
    n0: ["vascern-venous/venous-malformation-coagulation-1"]
    n1: ["vascern-venous/venous-malformation-coagulation-2"]
    n2: ["vascern-venous/venous-malformation-coagulation-3"]
    n3: ["vascern-venous/venous-malformation-coagulation-4"]
    n4: ["vascern-venous/venous-malformation-coagulation-5"]
    n5: ["vascern-venous/venous-malformation-coagulation-6"]
    n6: ["vascern-venous/venous-malformation-coagulation-7"]
columns:
  - kind: text
    id: tx
    title: Diagram
    items:
      - { id: body, body: true, title: "Coagulation review in venous malformations" }
  - { kind: evidence, id: ev, title: Recommendations }
links: []
---

```mermaid
flowchart TD
    n0["Assess coagulation status in a<br/>patient with venous<br/>malformation"]
    n1{"Is fibrinogen low?"}
    n2["Involve haematology to discuss<br/>anticoagulation and procedural<br/>safety"]
    n3{"Is D-dimer raised?"}
    n4{"Painful lesion or increased<br/>thrombotic risk such as planned<br/>intervention or pregnancy?"}
    n5["Discuss low molecular weight<br/>heparin with the specialist<br/>team"]
    n6["No routine anticoagulation on<br/>these findings alone and<br/>reassess when risks change"]
    n0 --> n1
    n1 -->|"Yes"| n2
    n1 -->|"No"| n3
    n3 -->|"Yes"| n4
    n3 -->|"No"| n6
    n4 -->|"Yes"| n5
    n4 -->|"No"| n6
```

Independent English flowchart adapted from the [working group article by Dompmartin et al.](https://doi.org/10.1097/JOVA.0000000000000064) under [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/). Decisions are selected and reworded from the text. Consult a specialist centre for individual care.
