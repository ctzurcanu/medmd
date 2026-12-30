---
title: "Kidney measures in cardiovascular risk assessment for Māori"
license: cc-by-nc-sa-3.0-igo
diagram:
  summary: "Use the New Zealand guideline’s diabetes and age criteria for starting five-year risk assessment."
  topic: Kidneys and urinary tract
  status: draft
  drafted: 2026-12-30
  conditions: [{"name": "Chronic kidney disease"}]
  specialties: ["Nephrology", "General practice"]
  systems: ["Urinary system", "Cardiovascular system"]
  stages: ["Screening"]
  patients: ["Adults"]
  boxes:
    n0: ["cari-nz-2023/ckd-maori-risk-1"]
    n1: ["cari-nz-2023/ckd-maori-risk-2"]
    n2: ["cari-nz-2023/ckd-maori-risk-3"]
    n3: ["cari-nz-2023/ckd-maori-risk-4"]
    n4: ["cari-nz-2023/ckd-maori-risk-5"]
    n5: ["cari-nz-2023/ckd-maori-risk-6"]
    n6: ["cari-nz-2023/ckd-maori-risk-7"]
columns:
  - kind: text
    id: tx
    title: Diagram
    items:
      - { id: body, body: true, title: "Kidney measures in cardiovascular risk assessment for Māori" }
  - { kind: evidence, id: ev, title: Recommendations }
links: []
---

```mermaid
flowchart TD
    n0["Māori adult in primary<br/>prevention"]
    n1{"Diabetes diagnosed?"}
    n2["Begin risk assessment at<br/>diabetes diagnosis"]
    n3{"Man aged 30 or over or woman<br/>aged 40 or over?"}
    n4["Review other indications and<br/>reassess when eligible"]
    n5["Obtain urine albumin to<br/>creatinine ratio and estimated<br/>glomerular filtration rate"]
    n6["Include both kidney measures in<br/>the New Zealand five-year<br/>cardiovascular risk calculation"]
    n0 --> n1
    n1 -->|"Yes"| n2
    n1 -->|"No"| n3
    n2 --> n5
    n3 -->|"Yes"| n5
    n3 -->|"Below threshold"| n4
    n5 --> n6
```

Adapted from Walker et al., CARI Guidelines, Sydney (2023), [Clinical practice guidelines for management of chronic kidney disease for Māori in Aotearoa New Zealand](https://www.cariguidelines.org/wp-content/uploads/2023/06/CARI-guideline-for-clinical-management-of-chronic-kidney-disease-for-Maori_V2.pdf), [CC BY-NC-SA 3.0 IGO](https://creativecommons.org/licenses/by-nc-sa/3.0/igo/). MedMD selected and reworded the recommendations for this flowchart.
