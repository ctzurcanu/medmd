---
title: "Potassium review during finerenone treatment"
license: cc-by-nc-sa-4.0
diagram:
  summary: "Review safety before increasing a 10 mg daily dose in eligible patients under the EsSalud renal protocol."
  topic: Kidneys and urinary tract
  status: draft
  drafted: 2026-12-30
  conditions: [{"name": "Type 2 diabetes"}, {"name": "Chronic kidney disease"}]
  specialties: ["Endocrinology", "Nephrology"]
  systems: ["Urinary system", "Endocrine system"]
  stages: ["Follow-up"]
  patients: ["Adults with diabetes"]
  boxes:
    n0: ["ietsi-5807/finerenone-potassium-review-1"]
    n1: ["ietsi-5807/finerenone-potassium-review-2"]
    n2: ["ietsi-5807/finerenone-potassium-review-3"]
    n3: ["ietsi-5807/finerenone-potassium-review-4"]
    n4: ["ietsi-5807/finerenone-potassium-review-5"]
    n5: ["ietsi-5807/finerenone-potassium-review-6"]
    n6: ["ietsi-5807/finerenone-potassium-review-7"]
    n7: ["ietsi-5807/finerenone-potassium-review-8"]
columns:
  - kind: text
    id: tx
    title: Diagram
    items:
      - { id: body, body: true, title: "Potassium review during finerenone treatment" }
  - { kind: evidence, id: ev, title: Recommendations }
links: []
---

```mermaid
flowchart TD
    n0["Check serum potassium and<br/>estimated filtration in the<br/>renal clinic"]
    n1{"Potassium above 5.5 mmol per<br/>litre?"}
    n2["Hold treatment and manage<br/>hyperkalaemia. Reassess<br/>restarting at 10 mg only once<br/>below 5.0 and clinically<br/>appropriate"]
    n3{"Potassium above 4.8 and at most<br/>5.5 mmol per litre?"}
    n4["Maintain 10 mg with continued<br/>safety monitoring if suitable"]
    n5{"At least 4 weeks on treatment<br/>with stable estimated<br/>filtration?"}
    n6["Consider 20 mg daily after<br/>assessing hypotension and<br/>hyperkalaemia risk"]
    n7["Defer escalation and review<br/>renal function and tolerability"]
    n0 --> n1
    n1 -->|"Yes"| n2
    n1 -->|"No"| n3
    n3 -->|"Yes"| n4
    n3 -->|"No"| n5
    n5 -->|"Yes"| n6
    n5 -->|"No"| n7
```

Adapted from [EsSalud, IETSI, Peru (2025)](https://repositorio.essalud.gob.pe/handle/20.500.12959/5807) under [CC BY-NC-SA 4.0](https://creativecommons.org/licenses/by-nc-sa/4.0/). MedMD selected, translated and redrew these decisions. This draft reflects the cited Peruvian edition.
