---
title: "When to repeat neonatal urinary ultrasound at one month"
license: cc-by-4.0
diagram:
  summary: "Apply the Swiss one-month follow-up criteria after urgent obstruction has been addressed."
  topic: Children and adolescents
  status: draft
  drafted: 2026-12-30
  conditions: [{"name": "Urinary tract dilation"}]
  specialties: ["Paediatrics", "Urology", "Nephrology"]
  systems: ["Urinary system"]
  stages: ["Follow-up"]
  patients: ["Newborns", "Infants"]
  boxes:
    n0: ["swiss-urinary-dilation-2024/renal-dilation-month-review-1"]
    n1: ["swiss-urinary-dilation-2024/renal-dilation-month-review-2"]
    n2: ["swiss-urinary-dilation-2024/renal-dilation-month-review-3"]
    n3: ["swiss-urinary-dilation-2024/renal-dilation-month-review-4"]
    n4: ["swiss-urinary-dilation-2024/renal-dilation-month-review-5"]
    n5: ["swiss-urinary-dilation-2024/renal-dilation-month-review-6"]
columns:
  - kind: text
    id: tx
    title: Diagram
    items:
      - { id: body, body: true, title: "When to repeat neonatal urinary ultrasound at one month" }
  - { kind: evidence, id: ev, title: Recommendations }
links: []
---

```mermaid
flowchart TD
    n0["Postnatal urinary tract<br/>dilation. Discuss any bladder<br/>anomaly, ureterocele or<br/>solitary kidney with the<br/>specialist team"]
    n1{"Anteroposterior renal pelvic<br/>diameter at least 15 mm?"}
    n2{"Diameter at least 10 mm plus<br/>peripheral calyceal dilation,<br/>abnormal renal tissue, dilated<br/>ureter or abnormal bladder?"}
    n3["Repeat ultrasound at one month<br/>of age and discuss further<br/>tests with paediatric urology<br/>and nephrology"]
    n4["Use the remaining risk-based<br/>follow-up criteria"]
    n5["If the ureter is dilated or the<br/>bladder abnormal, consider<br/>discussing a voiding<br/>cystourethrogram with the<br/>specialist team"]
    n0 --> n1
    n1 -->|"Yes"| n3
    n1 -->|"No"| n2
    n2 -->|"Yes"| n3
    n2 -->|"No"| n4
    n3 --> n5
    n4 --> n5
```

Independent adaptation of selected text from [Bahadori et al. (2024)](https://doi.org/10.3390/children11121561) under [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/). Decisions are condensed and reworded for this diagram.
