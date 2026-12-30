---
title: "Kidney specialist referral for First Nations Australians"
license: cc-by-4.0
diagram:
  summary: "Check filtration rate, decline, albuminuria and blood pressure against the regional referral criteria."
  topic: Kidneys and urinary tract
  status: draft
  drafted: 2026-12-30
  conditions: [{"name": "Chronic kidney disease"}]
  specialties: ["Nephrology", "General practice"]
  systems: ["Urinary system"]
  stages: ["Follow-up"]
  patients: ["Adults"]
  boxes:
    n0: ["cari-first-nations-2023/ckd-first-nations-referral-1"]
    n1: ["cari-first-nations-2023/ckd-first-nations-referral-2"]
    n2: ["cari-first-nations-2023/ckd-first-nations-referral-3"]
    n3: ["cari-first-nations-2023/ckd-first-nations-referral-4"]
    n4: ["cari-first-nations-2023/ckd-first-nations-referral-5"]
    n5: ["cari-first-nations-2023/ckd-first-nations-referral-6"]
    n6: ["cari-first-nations-2023/ckd-first-nations-referral-7"]
columns:
  - kind: text
    id: tx
    title: Diagram
    items:
      - { id: body, body: true, title: "Kidney specialist referral for First Nations Australians" }
  - { kind: evidence, id: ev, title: Recommendations }
links: []
---

```mermaid
flowchart TD
    n0["First Nations Australian adult<br/>with chronic kidney disease"]
    n1{"Estimated filtration rate 45<br/>mL/min/1.73 m² or lower?"}
    n2{"Sustained fall of more than 10<br/>mL/min/1.73 m² per year?"}
    n3{"Persistent urine albumin to<br/>creatinine ratio above 30<br/>mg/mmol?"}
    n4{"Blood pressure above target<br/>despite at least three blood<br/>pressure medicines?"}
    n5["Refer to nephrology or a<br/>specialist-supported kidney<br/>team"]
    n6["Continue monitoring and assess<br/>any other reason for referral"]
    n0 --> n1
    n1 -->|"Yes"| n5
    n1 -->|"No"| n2
    n2 -->|"Yes"| n5
    n2 -->|"No"| n3
    n3 -->|"Yes"| n5
    n3 -->|"No"| n4
    n4 -->|"Yes"| n5
    n4 -->|"No"| n6
```

Adapted from Tunnicliffe et al., Medical Journal of Australia 219 (2023), [Recommendations for culturally safe clinical kidney care for First Nations Australians: a guideline summary](https://doi.org/10.5694/mja2.52114), [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/). MedMD selected and reworded the recommendations for this flowchart.
