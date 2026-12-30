---
title: "Shock index in suspected postpartum haemorrhage"
license: cc-by-nc-sa-4.0
diagram:
  summary: "Interpret a rapid circulatory warning sign alongside measured blood loss during urgent obstetric care."
  topic: Pregnancy and newborn
  status: draft
  drafted: 2026-12-30
  conditions: [{"name": "Postpartum haemorrhage"}]
  specialties: ["Obstetrics", "Midwifery"]
  systems: ["Reproductive system", "Cardiovascular system"]
  stages: ["Diagnosis"]
  patients: ["Postpartum women"]
  boxes:
    n0: ["ietsi-5767/postpartum-shock-index-1"]
    n1: ["ietsi-5767/postpartum-shock-index-2"]
    n2: ["ietsi-5767/postpartum-shock-index-3"]
    n3: ["ietsi-5767/postpartum-shock-index-4"]
    n4: ["ietsi-5767/postpartum-shock-index-5"]
    n5: ["ietsi-5767/postpartum-shock-index-6"]
columns:
  - kind: text
    id: tx
    title: Diagram
    items:
      - { id: body, body: true, title: "Shock index in suspected postpartum haemorrhage" }
  - { kind: evidence, id: ev, title: Recommendations }
links: []
---

```mermaid
flowchart TD
    n0["Suspected postpartum bleeding<br/>requires immediate assessment<br/>and response"]
    n1["Divide heart rate by systolic<br/>blood pressure"]
    n2{"Is the shock index at least<br/>0.9?"}
    n3["Treat as a warning for<br/>haemorrhage under the Peruvian<br/>protocol"]
    n4["Continue clinical assessment<br/>because a lower value alone<br/>cannot exclude haemorrhage"]
    n5["Quantify loss by weighing<br/>blood-soaked material or<br/>measuring collected volume<br/>without delaying treatment"]
    n0 --> n1
    n1 --> n2
    n2 -->|"Yes"| n3
    n2 -->|"No"| n4
    n3 --> n5
    n4 --> n5
```

Adapted from [EsSalud, IETSI, Peru (2025)](https://repositorio.essalud.gob.pe/handle/20.500.12959/5767) under [CC BY-NC-SA 4.0](https://creativecommons.org/licenses/by-nc-sa/4.0/). MedMD selected, translated and redrew these decisions. This draft reflects the cited Peruvian edition.
