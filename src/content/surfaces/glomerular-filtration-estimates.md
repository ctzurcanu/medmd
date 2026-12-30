---
title: "Interpreting filtration estimates in glomerular disease"
license: cc-by-nc-4.0
diagram:
  summary: "Consider age, population validation and low albumin before interpreting creatinine-based estimates."
  topic: Kidneys and urinary tract
  status: draft
  drafted: 2026-12-30
  conditions: [{"name": "Glomerular disease"}]
  specialties: ["Nephrology"]
  systems: ["Urinary system"]
  stages: ["Diagnosis"]
  patients: ["Children", "Adolescents", "Adults"]
  boxes:
    n0: ["cari-glomerular/glomerular-filtration-estimates-1"]
    n1: ["cari-glomerular/glomerular-filtration-estimates-2"]
    n2: ["cari-glomerular/glomerular-filtration-estimates-3"]
    n3: ["cari-glomerular/glomerular-filtration-estimates-4"]
    n4: ["cari-glomerular/glomerular-filtration-estimates-5"]
    n5: ["cari-glomerular/glomerular-filtration-estimates-6"]
    n6: ["cari-glomerular/glomerular-filtration-estimates-7"]
columns:
  - kind: text
    id: tx
    title: Diagram
    items:
      - { id: body, body: true, title: "Interpreting filtration estimates in glomerular disease" }
  - { kind: evidence, id: ev, title: Recommendations }
links: []
---

```mermaid
flowchart TD
    n0["Estimate filtration in<br/>glomerular disease"]
    n1{"Younger than 25 years?"}
    n2["Consider the 2021 CKiD U25<br/>equation"]
    n3["Consider CKD-EPI and recognise<br/>limited validation in First<br/>Nations Australian and Māori<br/>populations"]
    n4{"Nephrotic syndrome with low<br/>serum albumin?"}
    n5["Creatinine-based estimates can<br/>overstate true filtration.<br/>Interpret with particular<br/>caution"]
    n6["Review the estimate alongside<br/>the clinical assessment"]
    n0 --> n1
    n1 -->|"Yes"| n2
    n1 -->|"No"| n3
    n2 --> n4
    n3 --> n4
    n4 -->|"Yes"| n5
    n4 -->|"No"| n6
```

Adapted from Bose et al., Nephrology, [CARI Guidelines Commentary on the KDIGO Clinical Practice Guideline for the Management of Glomerular Diseases](https://doi.org/10.1111/nep.70119), [CC BY-NC 4.0](https://creativecommons.org/licenses/by-nc/4.0/). MedMD selected and reworded the recommendations for this flowchart.
