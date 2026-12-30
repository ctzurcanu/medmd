---
title: "Rehabilitation after hospitalisation for COVID-19 in children"
license: cc-by-nc-sa-4.0
diagram:
  summary: "Identify respiratory, physical and communication needs in children recovering from severe illness."
  topic: Children and adolescents
  status: draft
  drafted: 2026-12-30
  conditions: [{"name": "COVID-19"}]
  specialties: ["Paediatrics", "Rehabilitation"]
  systems: ["Respiratory system", "Musculoskeletal system"]
  stages: ["Follow-up"]
  patients: ["Children", "Adolescents"]
  boxes:
    n0: ["ietsi-2188/child-covid-rehabilitation-1"]
    n1: ["ietsi-2188/child-covid-rehabilitation-2"]
    n2: ["ietsi-2188/child-covid-rehabilitation-3"]
    n3: ["ietsi-2188/child-covid-rehabilitation-4"]
    n4: ["ietsi-2188/child-covid-rehabilitation-5"]
columns:
  - kind: text
    id: tx
    title: Diagram
    items:
      - { id: body, body: true, title: "Rehabilitation after hospitalisation for COVID-19 in children" }
  - { kind: evidence, id: ev, title: Recommendations }
links: []
---

```mermaid
flowchart TD
    n0["Start individualised<br/>respiratory and physical<br/>rehabilitation in hospital as<br/>clinically feasible"]
    n1{"Severe illness, ventilation or<br/>prolonged immobility?"}
    n2["Assess pulmonary impairment,<br/>weakness, confusion, swallowing<br/>and communication difficulties"]
    n3["Coordinate multidisciplinary<br/>therapy and continue<br/>rehabilitation as spontaneous<br/>ventilation returns"]
    n4["Review ongoing needs and<br/>consider remote follow-up at<br/>discharge"]
    n0 --> n1
    n1 -->|"Yes"| n2
    n1 -->|"No"| n3
    n2 --> n3
    n3 --> n4
```

Adapted from [EsSalud, IETSI, Peru (2022)](https://repositorio.essalud.gob.pe/handle/20.500.12959/2188) under [CC BY-NC-SA 4.0](https://creativecommons.org/licenses/by-nc-sa/4.0/). MedMD selected, translated and redrew these decisions. This draft reflects the cited Peruvian edition.
