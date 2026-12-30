---
title: "Managing kaposiform hemangioendothelioma without Kasabach–Merritt phenomenon"
license: cc-by-4.0
diagram:
  summary: "Consider the size and functional consequences of the lesion before choosing observation or systemic treatment."
  topic: Children and adolescents
  status: draft
  drafted: 2026-12-30
  conditions: [{"name": "Kaposiform hemangioendothelioma"}]
  specialties: ["Paediatrics", "Haematology", "Oncology"]
  systems: ["Cardiovascular system"]
  stages: ["Treatment"]
  patients: ["Infants", "Children"]
  boxes:
    n0: ["vascern-khe/khe-without-coagulopathy-1"]
    n1: ["vascern-khe/khe-without-coagulopathy-2"]
    n2: ["vascern-khe/khe-without-coagulopathy-3"]
    n3: ["vascern-khe/khe-without-coagulopathy-4"]
    n4: ["vascern-khe/khe-without-coagulopathy-5"]
    n5: ["vascern-khe/khe-without-coagulopathy-6"]
columns:
  - kind: text
    id: tx
    title: Diagram
    items:
      - { id: body, body: true, title: "Managing kaposiform hemangioendothelioma without Kasabach–Merritt phenomenon" }
  - { kind: evidence, id: ev, title: Recommendations }
links: []
---

```mermaid
flowchart TD
    n0["Specialist assessment has<br/>excluded Kasabach–Merritt<br/>phenomenon"]
    n1{"Is the tumour large,<br/>disfiguring, functionally<br/>limiting or life-threatening?"}
    n2["Consider sirolimus as<br/>first-line therapy"]
    n3["If response is inadequate,<br/>reassess the diagnosis"]
    n4["If confirmed, discuss adding<br/>vincristine with the specialist<br/>team"]
    n5["For small low-risk lesions,<br/>consider observation or<br/>complete excision if function<br/>and appearance can be preserved"]
    n0 --> n1
    n1 -->|"Yes"| n2
    n1 -->|"No"| n5
    n2 --> n3
    n3 --> n4
```

Independent English flowchart adapted from the [working group article by Gasparella et al.](https://doi.org/10.1007/s00431-025-06631-6) under [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/). Decisions are selected and reworded from the text. Consult a specialist centre for individual care.
