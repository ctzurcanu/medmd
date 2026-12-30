---
title: "Urgent assessment of bilateral renal pelvic dilation in newborn boys"
license: cc-by-4.0
diagram:
  summary: "Plan the first day of care for boys with bilateral prenatal renal pelvic dilation under the Swiss consensus."
  topic: Children and adolescents
  status: draft
  drafted: 2026-12-30
  conditions: [{"name": "Urinary tract dilation"}]
  specialties: ["Neonatology", "Urology", "Nephrology"]
  systems: ["Urinary system"]
  stages: ["Diagnosis", "Treatment"]
  patients: ["Newborns"]
  boxes:
    n0: ["swiss-urinary-dilation-2024/neonatal-bilateral-renal-dilation-1"]
    n1: ["swiss-urinary-dilation-2024/neonatal-bilateral-renal-dilation-2"]
    n2: ["swiss-urinary-dilation-2024/neonatal-bilateral-renal-dilation-3"]
    n3: ["swiss-urinary-dilation-2024/neonatal-bilateral-renal-dilation-4"]
    n4: ["swiss-urinary-dilation-2024/neonatal-bilateral-renal-dilation-5"]
columns:
  - kind: text
    id: tx
    title: Diagram
    items:
      - { id: body, body: true, title: "Urgent assessment of bilateral renal pelvic dilation in newborn boys" }
  - { kind: evidence, id: ev, title: Recommendations }
links: []
---

```mermaid
flowchart TD
    n0["Newborn boy with an<br/>anteroposterior renal pelvic<br/>diameter of at least 7 mm on<br/>each side before birth"]
    n1{"Strong antenatal suspicion of<br/>lower urinary tract<br/>obstruction?"}
    n2["Arrange urgent urethral<br/>catheterisation at birth<br/>alongside the newborn<br/>assessment"]
    n3["Measure cord blood cystatin C<br/>or use serial serum creatinine<br/>if unavailable. Obtain urgent<br/>ultrasound on day 0 or 1"]
    n4["Review renal tissue and the<br/>bladder for obstruction<br/>requiring urgent relief. Early<br/>ultrasound can underestimate<br/>dilation"]
    n0 --> n1
    n1 -->|"Yes"| n2
    n1 -->|"No"| n3
    n2 --> n3
    n3 --> n4
```

Independent adaptation of selected text from [Bahadori et al. (2024)](https://doi.org/10.3390/children11121561) under [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/). Decisions are condensed and reworded for this diagram.
