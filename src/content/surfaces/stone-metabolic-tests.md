---
title: "Metabolic testing after a kidney stone"
license: cc-by-nc-4.0
diagram:
  summary: "Choose basic tests, a full urine collection and selective cystine screening."
  topic: Kidneys and urinary tract
  status: draft
  drafted: 2026-12-30
  conditions: [{"name": "Kidney stones"}]
  specialties: ["Nephrology", "Urology"]
  systems: ["Urinary system"]
  stages: ["Diagnosis"]
  patients: ["Adults"]
  boxes:
    n0: ["cari-stones-2026/stone-metabolic-tests-1"]
    n1: ["cari-stones-2026/stone-metabolic-tests-2"]
    n2: ["cari-stones-2026/stone-metabolic-tests-3"]
    n3: ["cari-stones-2026/stone-metabolic-tests-4"]
    n4: ["cari-stones-2026/stone-metabolic-tests-5"]
    n5: ["cari-stones-2026/stone-metabolic-tests-6"]
    n6: ["cari-stones-2026/stone-metabolic-tests-7"]
    n7: ["cari-stones-2026/stone-metabolic-tests-8"]
columns:
  - kind: text
    id: tx
    title: Diagram
    items:
      - { id: body, body: true, title: "Metabolic testing after a kidney stone" }
  - { kind: evidence, id: ev, title: Recommendations }
links: []
---

```mermaid
flowchart TD
    n0["Review prior stones, family<br/>history, work, medicines and<br/>medical conditions"]
    n1["Check blood chemistry including<br/>calcium, kidney function, urate<br/>and parathyroid hormone"]
    n2["Use midstream urine to check pH<br/>and exclude infection"]
    n3{"Recurrent or high-risk stone<br/>formation?"}
    n4["Analyse recurrent stones.<br/>Collect 24-hour urine for<br/>volume, pH, calcium, citrate,<br/>oxalate and other solutes"]
    n5{"Stone type unknown with early<br/>onset or a strong family<br/>history?"}
    n6["Include a midstream urine<br/>cystine screen"]
    n7["Review the results with the<br/>patient to select prevention<br/>measures"]
    n0 --> n1
    n1 --> n2
    n2 --> n3
    n3 -->|"Yes"| n4
    n3 -->|"No"| n7
    n4 --> n5
    n5 -->|"Yes"| n6
    n5 -->|"No"| n7
    n6 --> n7
```

Adapted from Tunnicliffe et al., Kidney International Reports 11 (2026), 106346, [Prevention of Recurrent Kidney Stones: A CARI Guidelines Summary](https://doi.org/10.1016/j.ekir.2026.106346), [CC BY-NC 4.0](https://creativecommons.org/licenses/by-nc/4.0/). MedMD selected and reworded the recommendations for this flowchart.
