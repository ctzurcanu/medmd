---
title: "Malnutrition screening and repeat assessment in adults"
license: cc-by-nc-sa-4.0
diagram:
  summary: "Choose when to repeat screening and when to arrange a full nutritional assessment."
  topic: Metabolism and weight
  status: draft
  drafted: 2026-12-30
  conditions: [{"name": "Malnutrition"}]
  specialties: ["Nutrition", "Internal medicine"]
  systems: ["Whole body"]
  stages: ["Screening"]
  patients: ["Adults", "Older adults"]
  boxes:
    n0: ["ietsi-2182/adult-nutrition-rescreen-1"]
    n1: ["ietsi-2182/adult-nutrition-rescreen-2"]
    n2: ["ietsi-2182/adult-nutrition-rescreen-3"]
    n3: ["ietsi-2182/adult-nutrition-rescreen-4"]
    n4: ["ietsi-2182/adult-nutrition-rescreen-5"]
    n5: ["ietsi-2182/adult-nutrition-rescreen-6"]
    n6: ["ietsi-2182/adult-nutrition-rescreen-7"]
columns:
  - kind: text
    id: tx
    title: Diagram
    items:
      - { id: body, body: true, title: "Malnutrition screening and repeat assessment in adults" }
  - { kind: evidence, id: ev, title: Recommendations }
links: []
---

```mermaid
flowchart TD
    n0["Screen at admission or at the<br/>first outpatient or home visit"]
    n1{"Risk threshold met on the<br/>selected tool, such as MUST at<br/>least 1, MST at least 2 or<br/>MNA-SF at most 11 in older<br/>adults?"}
    n2["Assess measurements, body<br/>composition, biochemical<br/>findings, clinical status and<br/>diet"]
    n3["Plan individual nutritional<br/>support and act immediately<br/>when urgent"]
    n4{"Where is care taking place?"}
    n5["Repeat screening weekly during<br/>admission"]
    n6["Repeat screening when clinical<br/>concerns arise"]
    n0 --> n1
    n1 -->|"Yes"| n2
    n1 -->|"No"| n4
    n2 --> n3
    n4 -->|"Hospital ward"| n5
    n4 -->|"Clinic or home"| n6
```

Adapted from [EsSalud, IETSI, Peru (2021)](https://repositorio.essalud.gob.pe/handle/20.500.12959/2182) under [CC BY-NC-SA 4.0](https://creativecommons.org/licenses/by-nc-sa/4.0/). MedMD selected, translated and redrew these decisions. This draft reflects the cited Peruvian edition.
