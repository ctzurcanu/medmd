---
title: "Investigating bone disease in paediatric kidney care"
license: cc-by-4.0
diagram:
  summary: "Identify when a management decision warrants more than biochemical assessment in children with kidney disease."
  topic: Children and adolescents
  status: draft
  drafted: 2026-12-30
  conditions: [{"name": "Renal osteodystrophy"}]
  specialties: ["Nephrology", "Paediatrics"]
  systems: ["Urinary system", "Musculoskeletal system"]
  stages: ["Diagnosis"]
  patients: ["Children", "Adolescents"]
  boxes:
    n0: ["child-ckd-bone-china/child-renal-bone-assessment-1"]
    n1: ["child-ckd-bone-china/child-renal-bone-assessment-2"]
    n2: ["child-ckd-bone-china/child-renal-bone-assessment-3"]
    n3: ["child-ckd-bone-china/child-renal-bone-assessment-4"]
    n4: ["child-ckd-bone-china/child-renal-bone-assessment-5"]
    n5: ["child-ckd-bone-china/child-renal-bone-assessment-6"]
    n6: ["child-ckd-bone-china/child-renal-bone-assessment-7"]
columns:
  - kind: text
    id: tx
    title: Diagram
    items:
      - { id: body, body: true, title: "Investigating bone disease in paediatric kidney care" }
  - { kind: evidence, id: ev, title: Recommendations }
links: []
---

```mermaid
flowchart TD
    n0["Child with stage G3a to G5D<br/>kidney disease and suspected<br/>mineral and bone disorder"]
    n1["Interpret intact parathyroid<br/>hormone with bone alkaline<br/>phosphatase"]
    n2{"Would bone density information<br/>help assess fracture risk?"}
    n3["Consider dual-energy X-ray<br/>absorptiometry"]
    n4{"Would identifying the type of<br/>renal osteodystrophy change<br/>treatment?"}
    n5["Discuss the possible role of<br/>bone biopsy with paediatric<br/>nephrology"]
    n6["Follow clinical and biochemical<br/>findings"]
    n0 --> n1
    n1 --> n2
    n2 -->|"Yes"| n3
    n2 -->|"No"| n4
    n3 --> n4
    n4 -->|"Yes"| n5
    n4 -->|"No"| n6
```

Independent adaptation of selected text from [Wang et al. (2026)](https://doi.org/10.1016/j.ekir.2026.106492) under [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/). Decisions are condensed and reworded for this diagram.
