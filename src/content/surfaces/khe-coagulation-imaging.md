---
title: "Investigating suspected kaposiform hemangioendothelioma"
license: cc-by-4.0
diagram:
  summary: "Check early for Kasabach–Merritt phenomenon while defining the extent of the tumour with a vascular anomalies centre."
  topic: Children and adolescents
  status: draft
  drafted: 2026-12-30
  conditions: [{"name": "Kaposiform hemangioendothelioma"}]
  specialties: ["Paediatrics", "Haematology", "Radiology"]
  systems: ["Cardiovascular system"]
  stages: ["Diagnosis"]
  patients: ["Infants", "Children"]
  boxes:
    n0: ["vascern-khe/khe-coagulation-imaging-1"]
    n1: ["vascern-khe/khe-coagulation-imaging-2"]
    n2: ["vascern-khe/khe-coagulation-imaging-3"]
    n3: ["vascern-khe/khe-coagulation-imaging-4"]
    n4: ["vascern-khe/khe-coagulation-imaging-5"]
    n5: ["vascern-khe/khe-coagulation-imaging-6"]
    n6: ["vascern-khe/khe-coagulation-imaging-7"]
    n7: ["vascern-khe/khe-coagulation-imaging-8"]
columns:
  - kind: text
    id: tx
    title: Diagram
    items:
      - { id: body, body: true, title: "Investigating suspected kaposiform hemangioendothelioma" }
  - { kind: evidence, id: ev, title: Recommendations }
links: []
---

```mermaid
flowchart TD
    n0["Child with suspected kaposiform<br/>hemangioendothelioma"]
    n1["Involve a vascular anomalies<br/>centre and check platelet<br/>count, D-dimer and fibrinogen<br/>promptly"]
    n2{"Severe thrombocytopenia and<br/>consumptive coagulopathy<br/>suggesting Kasabach–Merritt<br/>phenomenon?"}
    n3["Arrange emergency haematology<br/>care alongside investigation"]
    n4["Use Doppler ultrasound followed<br/>by contrast MRI to assess<br/>extent and consider malignant<br/>mimics"]
    n5{"Is biopsy risk acceptable?"}
    n6["Seek histological confirmation"]
    n7["Base specialist decisions on<br/>available clinical, laboratory<br/>and imaging evidence"]
    n0 --> n1
    n1 --> n2
    n2 -->|"Yes"| n3
    n2 -->|"No"| n4
    n3 --> n4
    n4 --> n5
    n5 -->|"Yes"| n6
    n5 -->|"No"| n7
```

Independent English flowchart adapted from the [working group article by Gasparella et al.](https://doi.org/10.1007/s00431-025-06631-6) under [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/). Decisions are selected and reworded from the text. Consult a specialist centre for individual care.
