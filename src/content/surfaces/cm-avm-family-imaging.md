---
title: "Discussing brain and spinal imaging in capillary malformation–AVM syndrome"
license: cc-by-4.0
diagram:
  summary: "Explain uncertainty about screening and follow-up to families affected by the syndrome."
  topic: Heart and circulation
  status: draft
  drafted: 2026-12-30
  conditions: [{"name": "Capillary malformation"}]
  specialties: ["Dermatology", "Neurology", "Medical genetics"]
  systems: ["Cardiovascular system", "Skin"]
  stages: ["Screening"]
  patients: ["Infants", "Children"]
  boxes:
    n0: ["vascern-capillary/cm-avm-family-imaging-1"]
    n1: ["vascern-capillary/cm-avm-family-imaging-2"]
    n2: ["vascern-capillary/cm-avm-family-imaging-3"]
    n3: ["vascern-capillary/cm-avm-family-imaging-4"]
    n4: ["vascern-capillary/cm-avm-family-imaging-5"]
columns:
  - kind: text
    id: tx
    title: Diagram
    items:
      - { id: body, body: true, title: "Discussing brain and spinal imaging in capillary malformation–AVM syndrome" }
  - { kind: evidence, id: ev, title: Recommendations }
links: []
---

```mermaid
flowchart TD
    n0["Child with capillary<br/>malformation–arteriovenous<br/>malformation syndrome"]
    n1["Discuss the risk of fast-flow<br/>central nervous system lesions<br/>and the uncertainty of routine<br/>screening"]
    n2{"If baseline head and spine<br/>imaging is obtained, is a<br/>lesion present?"}
    n3["Review observation versus<br/>intervention with the<br/>specialist team according to<br/>MRI findings"]
    n4["Explain that the need and<br/>interval for repeat screening<br/>after a normal study remain<br/>uncertain"]
    n0 --> n1
    n1 --> n2
    n2 -->|"Yes"| n3
    n2 -->|"No"| n4
```

Independent English flowchart adapted from the [working group article by Baselga et al.](https://doi.org/10.1097/jova.0000000000000102) under [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/). Decisions are selected and reworded from the text. Consult a specialist centre for individual care.
