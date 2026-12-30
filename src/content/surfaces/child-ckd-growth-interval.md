---
title: "Growth surveillance in children with chronic kidney disease"
license: cc-by-4.0
diagram:
  summary: "Adjust growth checks by age and biochemical monitoring by disease course in stages G2 to G5D."
  topic: Children and adolescents
  status: draft
  drafted: 2026-12-30
  conditions: [{"name": "Chronic kidney disease"}, {"name": "Growth failure"}]
  specialties: ["Nephrology", "Paediatrics"]
  systems: ["Urinary system"]
  stages: ["Follow-up"]
  patients: ["Infants", "Children", "Adolescents"]
  boxes:
    n0: ["child-ckd-bone-china/child-ckd-growth-interval-1"]
    n1: ["child-ckd-bone-china/child-ckd-growth-interval-2"]
    n2: ["child-ckd-bone-china/child-ckd-growth-interval-3"]
    n3: ["child-ckd-bone-china/child-ckd-growth-interval-4"]
    n4: ["child-ckd-bone-china/child-ckd-growth-interval-5"]
    n5: ["child-ckd-bone-china/child-ckd-growth-interval-6"]
    n6: ["child-ckd-bone-china/child-ckd-growth-interval-7"]
columns:
  - kind: text
    id: tx
    title: Diagram
    items:
      - { id: body, body: true, title: "Growth surveillance in children with chronic kidney disease" }
  - { kind: evidence, id: ev, title: Recommendations }
links: []
---

```mermaid
flowchart TD
    n0["Child with chronic kidney<br/>disease from stage G2 through<br/>dialysis"]
    n1{"Which age group applies?"}
    n2["Measure length at least monthly"]
    n3["Evaluate linear growth at least<br/>every three months"]
    n4["Evaluate linear growth at least<br/>every six to twelve months"]
    n5["Monitor calcium, phosphate,<br/>alkaline phosphatase, intact<br/>parathyroid hormone and<br/>25-hydroxyvitamin D"]
    n6["Adjust blood testing to kidney<br/>function, progression and<br/>treatment"]
    n0 --> n1
    n1 -->|"Under one year"| n2
    n1 -->|"One to three years"| n3
    n1 -->|"Over three years"| n4
    n2 --> n5
    n3 --> n5
    n4 --> n5
    n5 --> n6
```

Independent adaptation of selected text from [Wang et al. (2026)](https://doi.org/10.1016/j.ekir.2026.106492) under [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/). Decisions are condensed and reworded for this diagram.
