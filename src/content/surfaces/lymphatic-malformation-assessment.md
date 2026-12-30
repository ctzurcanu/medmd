---
title: "Assessing a suspected lymphatic malformation"
license: cc-by-4.0
diagram:
  summary: "Prioritise vital structures and define the extent of a cystic lesion."
  topic: Heart and circulation
  status: draft
  drafted: 2026-12-30
  conditions: [{"name": "Lymphatic malformation"}]
  specialties: ["Paediatrics", "Radiology", "Surgery"]
  systems: ["Lymphatic system"]
  stages: ["Diagnosis"]
  patients: ["Children", "Adults"]
  boxes:
    n0: ["vascern-lymphatic/lymphatic-malformation-assessment-1"]
    n1: ["vascern-lymphatic/lymphatic-malformation-assessment-2"]
    n2: ["vascern-lymphatic/lymphatic-malformation-assessment-3"]
    n3: ["vascern-lymphatic/lymphatic-malformation-assessment-4"]
    n4: ["vascern-lymphatic/lymphatic-malformation-assessment-5"]
    n5: ["vascern-lymphatic/lymphatic-malformation-assessment-6"]
    n6: ["vascern-lymphatic/lymphatic-malformation-assessment-7"]
columns:
  - kind: text
    id: tx
    title: Diagram
    items:
      - { id: body, body: true, title: "Assessing a suspected lymphatic malformation" }
  - { kind: evidence, id: ev, title: Recommendations }
links: []
---

```mermaid
flowchart TD
    n0["New or enlarging swelling<br/>suspected to be a lymphatic<br/>malformation"]
    n1{"Possible airway compression or<br/>compromise of another vital<br/>structure?"}
    n2["Arrange immediate emergency<br/>assessment with specialists"]
    n3["Review clinical history and<br/>examination and begin with<br/>Doppler ultrasound"]
    n4{"Is the extent uncertain or is<br/>intervention being considered?"}
    n5["Obtain MRI to map lesion type<br/>and extent before deciding on<br/>surgery or sclerotherapy"]
    n6["Discuss symptoms and follow-up<br/>with the vascular anomalies<br/>team"]
    n0 --> n1
    n1 -->|"Yes"| n2
    n1 -->|"No"| n3
    n3 --> n4
    n4 -->|"Yes"| n5
    n4 -->|"No"| n6
```

Independent English flowchart adapted from the [working group article by Ghaffarpour et al.](https://doi.org/10.1016/j.ejmg.2022.104637) under [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/). Decisions are selected and reworded from the text. Consult a specialist centre for individual care.
