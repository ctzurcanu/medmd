---
title: "Hospital assessment for childhood pneumonia"
license: cc-by-nc-sa-4.0
diagram:
  summary: "Check severity, age, medical vulnerability and whether home observation is reliable."
  topic: Children and adolescents
  status: draft
  drafted: 2026-12-30
  conditions: [{"name": "Community-acquired pneumonia"}]
  specialties: ["Paediatrics", "Pulmonology"]
  systems: ["Respiratory system"]
  stages: ["Diagnosis"]
  patients: ["Infants", "Children", "Adolescents"]
  boxes:
    n0: ["ietsi-5748/child-pneumonia-place-of-care-1"]
    n1: ["ietsi-5748/child-pneumonia-place-of-care-2"]
    n2: ["ietsi-5748/child-pneumonia-place-of-care-3"]
    n3: ["ietsi-5748/child-pneumonia-place-of-care-4"]
    n4: ["ietsi-5748/child-pneumonia-place-of-care-5"]
    n5: ["ietsi-5748/child-pneumonia-place-of-care-6"]
columns:
  - kind: text
    id: tx
    title: Diagram
    items:
      - { id: body, body: true, title: "Hospital assessment for childhood pneumonia" }
  - { kind: evidence, id: ev, title: Recommendations }
links: []
---

```mermaid
flowchart TD
    n0["Suspected community-acquired<br/>pneumonia from age 1 month to<br/>under 18 years"]
    n1{"Hypoxaemia for altitude,<br/>cyanosis, respiratory distress,<br/>poor general condition, oral<br/>intolerance or complications?"}
    n2{"Age below 6 months or high-risk<br/>conditions such as prematurity,<br/>chronic cardiopulmonary disease<br/>or immunosuppression?"}
    n3{"Can the caregiver observe the<br/>child and give treatment<br/>reliably?"}
    n4["Arrange hospital care urgently<br/>according to severity"]
    n5["If suitable for outpatient care<br/>avoid routine chest radiographs<br/>and routine viral testing"]
    n0 --> n1
    n1 -->|"Yes"| n4
    n1 -->|"No"| n2
    n2 -->|"Yes"| n4
    n2 -->|"No"| n3
    n3 -->|"Yes"| n5
    n3 -->|"No"| n4
```

Adapted from [EsSalud, IETSI, Peru (2025)](https://repositorio.essalud.gob.pe/handle/20.500.12959/5748) under [CC BY-NC-SA 4.0](https://creativecommons.org/licenses/by-nc-sa/4.0/). MedMD selected, translated and redrew these decisions. This draft reflects the cited Peruvian edition.
