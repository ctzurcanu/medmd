---
title: "Assessing protein and blood in suspected glomerular disease"
license: cc-by-nc-4.0
diagram:
  summary: "Choose a protein measurement and consider how serology or genetics may contribute."
  topic: Kidneys and urinary tract
  status: draft
  drafted: 2026-12-30
  conditions: [{"name": "Glomerular disease"}]
  specialties: ["Nephrology"]
  systems: ["Urinary system"]
  stages: ["Diagnosis"]
  patients: ["Adults"]
  boxes:
    n0: ["cari-glomerular/glomerular-protein-assessment-1"]
    n1: ["cari-glomerular/glomerular-protein-assessment-2"]
    n2: ["cari-glomerular/glomerular-protein-assessment-3"]
    n3: ["cari-glomerular/glomerular-protein-assessment-4"]
    n4: ["cari-glomerular/glomerular-protein-assessment-5"]
    n5: ["cari-glomerular/glomerular-protein-assessment-6"]
    n6: ["cari-glomerular/glomerular-protein-assessment-7"]
columns:
  - kind: text
    id: tx
    title: Diagram
    items:
      - { id: body, body: true, title: "Assessing protein and blood in suspected glomerular disease" }
  - { kind: evidence, id: ev, title: Recommendations }
links: []
---

```mermaid
flowchart TD
    n0["Adult with suspected glomerular<br/>disease"]
    n1{"Marked proteinuria?"}
    n2["Prefer a timed urine collection<br/>for more reliable protein<br/>measurement"]
    n3["Assess haematuria, especially<br/>with suspected IgA nephropathy<br/>or IgA vasculitis"]
    n4{"Could serology or genetic<br/>testing clarify the cause?"}
    n5["Discuss with nephrology whether<br/>targeted tests complement or<br/>may substitute for biopsy"]
    n6["Review the indication for<br/>kidney biopsy with nephrology"]
    n0 --> n1
    n1 -->|"Yes"| n2
    n1 -->|"No"| n3
    n2 --> n3
    n3 --> n4
    n4 -->|"Yes"| n5
    n4 -->|"No"| n6
```

Adapted from Bose et al., Nephrology, [CARI Guidelines Commentary on the KDIGO Clinical Practice Guideline for the Management of Glomerular Diseases](https://doi.org/10.1111/nep.70119), [CC BY-NC 4.0](https://creativecommons.org/licenses/by-nc/4.0/). MedMD selected and reworded the recommendations for this flowchart.
