---
title: "When to increase haemodialysis frequency"
license: cc-by-nc-sa-4.0
diagram:
  summary: "Use residual function and clinical control to reassess an incremental prescription."
  topic: Kidneys and urinary tract
  status: draft
  drafted: 2026-12-30
  conditions: [{"name": "Chronic kidney disease"}]
  specialties: ["Nephrology"]
  systems: ["Urinary system"]
  stages: ["Follow-up"]
  patients: ["Adults"]
  boxes:
    n0: ["ietsi-6101/incremental-dialysis-review-1"]
    n1: ["ietsi-6101/incremental-dialysis-review-2"]
    n2: ["ietsi-6101/incremental-dialysis-review-3"]
    n3: ["ietsi-6101/incremental-dialysis-review-4"]
    n4: ["ietsi-6101/incremental-dialysis-review-5"]
    n5: ["ietsi-6101/incremental-dialysis-review-6"]
    n6: ["ietsi-6101/incremental-dialysis-review-7"]
columns:
  - kind: text
    id: tx
    title: Diagram
    items:
      - { id: body, body: true, title: "When to increase haemodialysis frequency" }
  - { kind: evidence, id: ev, title: Recommendations }
links: []
---

```mermaid
flowchart TD
    n0["Track urine volume monthly and<br/>measure residual clearance<br/>monthly for 6 months then<br/>quarterly"]
    n1["Review earlier after<br/>hospitalisation, illness or<br/>falling urine output"]
    n2{"Persistent uraemia, loss of<br/>volume or pressure control, or<br/>refractory metabolic<br/>abnormalities?"}
    n3["Review promptly for transition<br/>to three sessions a week"]
    n4{"Residual urea clearance below<br/>2.5 mL per minute per 1.73<br/>square metres?"}
    n5["If clinically stable confirm in<br/>2 weeks and escalate the<br/>schedule for confirmed decline"]
    n6["Continue surveillance and<br/>reassess eligibility"]
    n0 --> n1
    n1 --> n2
    n2 -->|"Yes"| n3
    n2 -->|"No"| n4
    n4 -->|"Yes"| n5
    n4 -->|"No"| n6
```

Adapted from [EsSalud, IETSI, Peru (2026)](https://repositorio.essalud.gob.pe/handle/20.500.12959/6101) under [CC BY-NC-SA 4.0](https://creativecommons.org/licenses/by-nc-sa/4.0/). MedMD selected, translated and redrew these decisions. This draft reflects the cited Peruvian edition.
