---
title: "Compression for painful limb venous malformations"
license: cc-by-4.0
diagram:
  summary: "Check the lesion subtype before prescribing a garment for an extensive symptomatic extremity lesion."
  topic: Heart and circulation
  status: draft
  drafted: 2026-12-30
  conditions: [{"name": "Venous malformation"}]
  specialties: ["Vascular surgery", "Haematology"]
  systems: ["Cardiovascular system"]
  stages: ["Treatment"]
  patients: ["Children", "Adults"]
  boxes:
    n0: ["vascern-venous/venous-malformation-compression-1"]
    n1: ["vascern-venous/venous-malformation-compression-2"]
    n2: ["vascern-venous/venous-malformation-compression-3"]
    n3: ["vascern-venous/venous-malformation-compression-4"]
    n4: ["vascern-venous/venous-malformation-compression-5"]
    n5: ["vascern-venous/venous-malformation-compression-6"]
columns:
  - kind: text
    id: tx
    title: Diagram
    items:
      - { id: body, body: true, title: "Compression for painful limb venous malformations" }
  - { kind: evidence, id: ev, title: Recommendations }
links: []
---

```mermaid
flowchart TD
    n0{"Has the team identified a<br/>glomuvenous malformation?"}
    n1["Avoid compression because it<br/>aggravates pain and discuss<br/>specialist options"]
    n2{"Is the lesion associated with<br/>Maffucci syndrome?"}
    n3["Compression is generally<br/>ineffective and other measures<br/>are needed"]
    n4["If anatomically feasible, use a<br/>tailored compression garment<br/>for symptom relief"]
    n5["Review persistent pain or<br/>inability to use compression<br/>with the treating team"]
    n0 -->|"Yes"| n1
    n0 -->|"No"| n2
    n2 -->|"Yes"| n3
    n2 -->|"No"| n4
    n4 --> n5
```

Independent English flowchart adapted from the [working group article by Dompmartin et al.](https://doi.org/10.1097/JOVA.0000000000000064) under [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/). Decisions are selected and reworded from the text. Consult a specialist centre for individual care.
