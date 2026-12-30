---
title: "Reviewing recurrence of kaposiform hemangioendothelioma"
license: cc-by-4.0
diagram:
  summary: "Use the speed of recurrence, compression and coagulation findings to guide specialist reassessment."
  topic: Children and adolescents
  status: draft
  drafted: 2026-12-30
  conditions: [{"name": "Kaposiform hemangioendothelioma"}]
  specialties: ["Paediatrics", "Haematology", "Oncology"]
  systems: ["Cardiovascular system"]
  stages: ["Follow-up"]
  patients: ["Infants", "Children"]
  boxes:
    n0: ["vascern-khe/khe-relapse-1"]
    n1: ["vascern-khe/khe-relapse-2"]
    n2: ["vascern-khe/khe-relapse-3"]
    n3: ["vascern-khe/khe-relapse-4"]
    n4: ["vascern-khe/khe-relapse-5"]
    n5: ["vascern-khe/khe-relapse-6"]
    n6: ["vascern-khe/khe-relapse-7"]
columns:
  - kind: text
    id: tx
    title: Diagram
    items:
      - { id: body, body: true, title: "Reviewing recurrence of kaposiform hemangioendothelioma" }
  - { kind: evidence, id: ev, title: Recommendations }
links: []
---

```mermaid
flowchart TD
    n0["Recurrent kaposiform<br/>hemangioendothelioma"]
    n1{"Kasabach–Merritt phenomenon<br/>present?"}
    n2["Involve expert haematology<br/>immediately for emergency<br/>management"]
    n3{"Rapid growth or compression of<br/>vital structures?"}
    n4["Discuss restarting sirolimus<br/>with the specialist team"]
    n5["Consider close observation with<br/>the specialist team"]
    n6["Individualise clinical review,<br/>blood counts, coagulation<br/>testing and MRI follow-up"]
    n0 --> n1
    n1 -->|"Yes"| n2
    n1 -->|"No"| n3
    n2 --> n4
    n3 -->|"Yes"| n4
    n3 -->|"No"| n5
    n4 --> n6
    n5 --> n6
```

Independent English flowchart adapted from the [working group article by Gasparella et al.](https://doi.org/10.1007/s00431-025-06631-6) under [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/). Decisions are selected and reworded from the text. Consult a specialist centre for individual care.
