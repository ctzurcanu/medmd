---
title: "Antianginal treatment when a first drug is poorly tolerated"
license: cc-by-nc-sa-4.0
diagram:
  summary: "Choose a replacement for symptom control while continuing secondary prevention."
  topic: Heart and circulation
  status: draft
  drafted: 2026-12-30
  conditions: [{"name": "Chronic coronary syndrome"}]
  specialties: ["Cardiology"]
  systems: ["Cardiovascular system"]
  stages: ["Treatment"]
  patients: ["Adults"]
  boxes:
    n0: ["ietsi-5336/angina-drug-intolerance-1"]
    n1: ["ietsi-5336/angina-drug-intolerance-2"]
    n2: ["ietsi-5336/angina-drug-intolerance-3"]
    n3: ["ietsi-5336/angina-drug-intolerance-4"]
    n4: ["ietsi-5336/angina-drug-intolerance-5"]
    n5: ["ietsi-5336/angina-drug-intolerance-6"]
columns:
  - kind: text
    id: tx
    title: Diagram
    items:
      - { id: body, body: true, title: "Antianginal treatment when a first drug is poorly tolerated" }
  - { kind: evidence, id: ev, title: Recommendations }
links: []
---

```mermaid
flowchart TD
    n0["Chronic coronary syndrome with<br/>short-acting nitrate relief and<br/>preventive care"]
    n1{"Is the beta blocker or calcium<br/>channel blocker tolerated?"}
    n2["Review symptom control and<br/>whether additional treatment is<br/>needed"]
    n3{"Is the alternative class<br/>suitable and tolerated?"}
    n4["Consider switching to the other<br/>class"]
    n5["If neither class is tolerated,<br/>offer an appropriate<br/>long-acting nitrate after<br/>safety review"]
    n0 --> n1
    n1 -->|"Yes"| n2
    n1 -->|"No"| n3
    n3 -->|"Yes"| n4
    n3 -->|"No"| n5
```

Adapted from [EsSalud, IETSI, Peru (2024)](https://repositorio.essalud.gob.pe/handle/20.500.12959/5336) under [CC BY-NC-SA 4.0](https://creativecommons.org/licenses/by-nc-sa/4.0/). MedMD selected, translated and redrew these decisions. This draft reflects the cited Peruvian edition.
