---
title: "Who can start incremental haemodialysis?"
license: cc-by-nc-sa-4.0
diagram:
  summary: "Check residual clearance, urine volume and clinical stability before choosing the initial schedule."
  topic: Kidneys and urinary tract
  status: draft
  drafted: 2026-12-30
  conditions: [{"name": "Chronic kidney disease"}]
  specialties: ["Nephrology"]
  systems: ["Urinary system"]
  stages: ["Treatment"]
  patients: ["Adults"]
  boxes:
    n0: ["ietsi-6101/incremental-haemodialysis-1"]
    n1: ["ietsi-6101/incremental-haemodialysis-2"]
    n2: ["ietsi-6101/incremental-haemodialysis-3"]
    n3: ["ietsi-6101/incremental-haemodialysis-4"]
    n4: ["ietsi-6101/incremental-haemodialysis-5"]
    n5: ["ietsi-6101/incremental-haemodialysis-6"]
columns:
  - kind: text
    id: tx
    title: Diagram
    items:
      - { id: body, body: true, title: "Who can start incremental haemodialysis?" }
  - { kind: evidence, id: ev, title: Recommendations }
links: []
---

```mermaid
flowchart TD
    n0["Adult starting planned<br/>haemodialysis"]
    n1{"Residual urea clearance at<br/>least 2.5 mL per minute per<br/>1.73 square metres and urine<br/>over 500 mL daily?"}
    n2{"Clinically stable without<br/>uraemia, wasting or progressive<br/>nutritional decline?"}
    n3{"Volume, blood pressure,<br/>potassium and acid-base status<br/>controlled medically?"}
    n4["Consider an incremental<br/>schedule with surveillance of<br/>residual function"]
    n5["Use conventional haemodialysis"]
    n0 --> n1
    n1 -->|"Yes"| n2
    n1 -->|"No"| n5
    n2 -->|"Yes"| n3
    n2 -->|"No"| n5
    n3 -->|"Yes"| n4
    n3 -->|"No"| n5
```

Adapted from [EsSalud, IETSI, Peru (2026)](https://repositorio.essalud.gob.pe/handle/20.500.12959/6101) under [CC BY-NC-SA 4.0](https://creativecommons.org/licenses/by-nc-sa/4.0/). MedMD selected, translated and redrew these decisions. This draft reflects the cited Peruvian edition.
