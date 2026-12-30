---
title: "Referral for renal denervation assessment"
license: cc-by-nc-4.0
diagram:
  summary: "Review apparent resistance and medication intolerance before considering a catheter-based intervention."
  topic: Heart and circulation
  status: draft
  drafted: 2026-12-30
  conditions: [{"name": "Resistant hypertension"}]
  specialties: ["Cardiology", "Nephrology"]
  systems: ["Cardiovascular system", "Urinary system"]
  stages: ["Treatment"]
  patients: ["Adults"]
  boxes:
    n0: ["uk-renal-denervation/renal-denervation-selection-1"]
    n1: ["uk-renal-denervation/renal-denervation-selection-2"]
    n2: ["uk-renal-denervation/renal-denervation-selection-3"]
    n3: ["uk-renal-denervation/renal-denervation-selection-4"]
    n4: ["uk-renal-denervation/renal-denervation-selection-5"]
    n5: ["uk-renal-denervation/renal-denervation-selection-6"]
columns:
  - kind: text
    id: tx
    title: Diagram
    items:
      - { id: body, body: true, title: "Referral for renal denervation assessment" }
  - { kind: evidence, id: ev, title: Recommendations }
links: []
---

```mermaid
flowchart TD
    n0{"Hypertension resistant to<br/>therapy or intolerance of blood<br/>pressure medicines?"}
    n1["Exclude a white-coat effect and<br/>investigate secondary causes,<br/>including current renal artery<br/>imaging"]
    n2["Review cardiovascular risk,<br/>complications and organ damage"]
    n3["Have a hypertension specialist<br/>and an interventionist jointly<br/>assess suitability"]
    n4["Discuss options with the<br/>patient and document and<br/>communicate the decision"]
    n5["Review standard hypertension<br/>management. Preference alone<br/>did not meet panel consensus"]
    n0 -->|"Yes"| n1
    n0 -->|"No"| n5
    n1 --> n2
    n2 --> n3
    n3 --> n4
```

Independent adaptation of selected text from [Haworth et al. (2026)](https://doi.org/10.1136/heartjnl-2025-327110) under [CC BY-NC 4.0](https://creativecommons.org/licenses/by-nc/4.0/). Decisions are condensed and reworded for this diagram.
