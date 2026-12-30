---
title: "Adjusting a peritoneal dialysis prescription"
license: cc-by-nc-sa-4.0
diagram:
  summary: "Match the starting dose and later adjustments to residual kidney function and peritoneal transport."
  topic: Kidneys and urinary tract
  status: draft
  drafted: 2026-12-30
  conditions: [{"name": "Chronic kidney disease"}]
  specialties: ["Nephrology"]
  systems: ["Urinary system"]
  stages: ["Follow-up"]
  patients: ["Adults"]
  boxes:
    n0: ["ietsi-6111/peritoneal-dialysis-prescription-1"]
    n1: ["ietsi-6111/peritoneal-dialysis-prescription-2"]
    n2: ["ietsi-6111/peritoneal-dialysis-prescription-3"]
    n3: ["ietsi-6111/peritoneal-dialysis-prescription-4"]
    n4: ["ietsi-6111/peritoneal-dialysis-prescription-5"]
    n5: ["ietsi-6111/peritoneal-dialysis-prescription-6"]
columns:
  - kind: text
    id: tx
    title: Diagram
    items:
      - { id: body, body: true, title: "Adjusting a peritoneal dialysis prescription" }
  - { kind: evidence, id: ev, title: Recommendations }
links: []
---

```mermaid
flowchart TD
    n0{"Is residual kidney function<br/>preserved?"}
    n1["Consider an incremental start<br/>and increase dialysis as<br/>residual function falls"]
    n2["Start at full dose"]
    n3["Check adequacy by Kt/V at 4 to<br/>6 weeks and peritoneal<br/>transport at 4 to 8 weeks"]
    n4["Reassess modality and use the<br/>lowest glucose concentration<br/>achieving adequate fluid<br/>removal"]
    n5["Monitor residual function at<br/>least every 2 months, Kt/V<br/>every 4 months or sooner and<br/>transport at least yearly"]
    n0 -->|"Yes"| n1
    n0 -->|"No"| n2
    n1 --> n3
    n2 --> n3
    n3 --> n4
    n4 --> n5
```

Adapted from [EsSalud, IETSI, Peru (2026)](https://repositorio.essalud.gob.pe/handle/20.500.12959/6111) under [CC BY-NC-SA 4.0](https://creativecommons.org/licenses/by-nc-sa/4.0/). MedMD selected, translated and redrew these decisions. This draft reflects the cited Peruvian edition.
