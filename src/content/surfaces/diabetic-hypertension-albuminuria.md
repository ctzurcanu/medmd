---
title: "Antihypertensive choice with type 2 diabetes"
license: cc-by-nc-sa-4.0
diagram:
  summary: "Use albuminuria to prioritise an initial drug class after checking contraindications."
  topic: Heart and circulation
  status: draft
  drafted: 2026-12-30
  conditions: [{"name": "Hypertension"}, {"name": "Type 2 diabetes"}]
  specialties: ["Cardiology", "Nephrology"]
  systems: ["Cardiovascular system", "Urinary system"]
  stages: ["Treatment"]
  patients: ["Adults with diabetes"]
  boxes:
    n0: ["ietsi-3614/diabetic-hypertension-albuminuria-1"]
    n1: ["ietsi-3614/diabetic-hypertension-albuminuria-2"]
    n2: ["ietsi-3614/diabetic-hypertension-albuminuria-3"]
    n3: ["ietsi-3614/diabetic-hypertension-albuminuria-4"]
columns:
  - kind: text
    id: tx
    title: Diagram
    items:
      - { id: body, body: true, title: "Antihypertensive choice with type 2 diabetes" }
  - { kind: evidence, id: ev, title: Recommendations }
links: []
---

```mermaid
flowchart TD
    n0["Adult with type 2 diabetes and<br/>essential hypertension<br/>requiring medication"]
    n1{"Is albuminuria present?"}
    n2["Prefer a suitable ACE inhibitor<br/>or angiotensin receptor blocker"]
    n3["Select an appropriate thiazide,<br/>ACE inhibitor, angiotensin<br/>receptor blocker or calcium<br/>channel blocker according to<br/>clinical factors"]
    n0 --> n1
    n1 -->|"Yes"| n2
    n1 -->|"No"| n3
```

Adapted from [EsSalud, IETSI, Peru (2022)](https://repositorio.essalud.gob.pe/handle/20.500.12959/3614) under [CC BY-NC-SA 4.0](https://creativecommons.org/licenses/by-nc-sa/4.0/). MedMD selected, translated and redrew these decisions. This draft reflects the cited Peruvian edition.
