---
title: "Kidney risk before gadolinium-enhanced MRI in Japan"
license: cc-by-4.0
diagram:
  summary: "Identify when an alternative to gadolinium is preferable and what to review if substitution is difficult."
  topic: Kidneys and urinary tract
  status: draft
  drafted: 2026-12-30
  conditions: [{"name": "Chronic kidney disease"}]
  specialties: ["Radiology", "Nephrology"]
  systems: ["Urinary system"]
  stages: ["Diagnosis"]
  patients: ["Adults"]
  boxes:
    n0: ["japan-mri-kidney-2024/gadolinium-kidney-risk-1"]
    n1: ["japan-mri-kidney-2024/gadolinium-kidney-risk-2"]
    n2: ["japan-mri-kidney-2024/gadolinium-kidney-risk-3"]
    n3: ["japan-mri-kidney-2024/gadolinium-kidney-risk-4"]
    n4: ["japan-mri-kidney-2024/gadolinium-kidney-risk-5"]
    n5: ["japan-mri-kidney-2024/gadolinium-kidney-risk-6"]
    n6: ["japan-mri-kidney-2024/gadolinium-kidney-risk-7"]
    n7: ["japan-mri-kidney-2024/gadolinium-kidney-risk-8"]
columns:
  - kind: text
    id: tx
    title: Diagram
    items:
      - { id: body, body: true, title: "Kidney risk before gadolinium-enhanced MRI in Japan" }
  - { kind: evidence, id: ev, title: Recommendations }
links: []
---

```mermaid
flowchart TD
    n0{"Is contrast essential to the<br/>MRI diagnosis?"}
    n1["Check estimated glomerular<br/>filtration rate before contrast<br/>except in emergencies"]
    n2["Avoid gadolinium"]
    n3{"Acute kidney injury, end-stage<br/>disease on long-term dialysis<br/>or non-dialysis chronic kidney<br/>disease with eGFR below 30<br/>mL/min/1.73 m²?"}
    n4{"Prefer alternative imaging. Is<br/>substitution feasible?"}
    n5["Follow the approved indication<br/>and dose"]
    n6["Use the alternative examination"]
    n7["Weigh the risk of nephrogenic<br/>systemic fibrosis. If<br/>proceeding, use the approved<br/>dose and space repeat studies<br/>as far apart as feasible"]
    n0 -->|"Yes"| n1
    n0 -->|"No"| n2
    n1 --> n3
    n3 -->|"Yes"| n4
    n3 -->|"No"| n5
    n4 -->|"Yes"| n6
    n4 -->|"No"| n7
```

Independent adaptation of selected text from [Japan Radiological Society and Japanese Society of Nephrology joint committee (2025)](https://doi.org/10.1007/s11604-024-01719-9) under [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/). Decisions are condensed and reworded for this diagram.
