---
title: "Annual kidney checks for First Nations Australian adults"
license: cc-by-4.0
diagram:
  summary: "Choose the urine sample and check whether albuminuria persists."
  topic: Kidneys and urinary tract
  status: draft
  drafted: 2026-12-30
  conditions: [{"name": "Chronic kidney disease"}]
  specialties: ["Nephrology", "General practice"]
  systems: ["Urinary system"]
  stages: ["Screening"]
  patients: ["Adults"]
  boxes:
    n0: ["cari-first-nations-2023/ckd-first-nations-screen-1"]
    n1: ["cari-first-nations-2023/ckd-first-nations-screen-2"]
    n2: ["cari-first-nations-2023/ckd-first-nations-screen-3"]
    n3: ["cari-first-nations-2023/ckd-first-nations-screen-4"]
    n4: ["cari-first-nations-2023/ckd-first-nations-screen-5"]
    n5: ["cari-first-nations-2023/ckd-first-nations-screen-6"]
    n6: ["cari-first-nations-2023/ckd-first-nations-screen-7"]
    n7: ["cari-first-nations-2023/ckd-first-nations-screen-8"]
columns:
  - kind: text
    id: tx
    title: Diagram
    items:
      - { id: body, body: true, title: "Annual kidney checks for First Nations Australian adults" }
  - { kind: evidence, id: ev, title: Recommendations }
links: []
---

```mermaid
flowchart TD
    n0["Offer a kidney health<br/>assessment at least annually<br/>from age 18"]
    n1["Check kidney function and blood<br/>pressure. Assess urine albumin<br/>to creatinine ratio"]
    n2{"First urine of the day<br/>available?"}
    n3["Use the first sample where<br/>possible"]
    n4["A random spot sample may be<br/>suitable"]
    n5{"Raised urine albumin to<br/>creatinine ratio?"}
    n6["Assess persistence with at<br/>least two measurements over<br/>three months and review<br/>referral criteria"]
    n7["Continue regular assessment and<br/>review other abnormal findings"]
    n0 --> n1
    n1 --> n2
    n2 -->|"Yes"| n3
    n2 -->|"Opportunistic check"| n4
    n3 --> n5
    n4 --> n5
    n5 -->|"Yes"| n6
    n5 -->|"No"| n7
```

Adapted from Tunnicliffe et al., Medical Journal of Australia 219 (2023), [Recommendations for culturally safe clinical kidney care for First Nations Australians: a guideline summary](https://doi.org/10.5694/mja2.52114), [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/). MedMD selected and reworded the recommendations for this flowchart.
