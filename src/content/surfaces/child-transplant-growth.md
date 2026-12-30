---
title: "Poor growth after paediatric kidney transplantation"
license: cc-by-4.0
diagram:
  summary: "Allow time for spontaneous catch-up growth before considering hormone therapy."
  topic: Children and adolescents
  status: draft
  drafted: 2026-12-30
  conditions: [{"name": "Kidney transplantation"}, {"name": "Growth failure"}]
  specialties: ["Nephrology", "Endocrinology"]
  systems: ["Urinary system", "Endocrine system"]
  stages: ["Follow-up"]
  patients: ["Children", "Adolescents"]
  boxes:
    n0: ["espn-ckd-growth/child-transplant-growth-1"]
    n1: ["espn-ckd-growth/child-transplant-growth-2"]
    n2: ["espn-ckd-growth/child-transplant-growth-3"]
    n3: ["espn-ckd-growth/child-transplant-growth-4"]
    n4: ["espn-ckd-growth/child-transplant-growth-5"]
    n5: ["espn-ckd-growth/child-transplant-growth-6"]
    n6: ["espn-ckd-growth/child-transplant-growth-7"]
    n7: ["espn-ckd-growth/child-transplant-growth-8"]
columns:
  - kind: text
    id: tx
    title: Diagram
    items:
      - { id: body, body: true, title: "Poor growth after paediatric kidney transplantation" }
  - { kind: evidence, id: ev, title: Recommendations }
links: []
---

```mermaid
flowchart TD
    n0["Child with impaired growth<br/>after a kidney transplant"]
    n1{"Has a full year passed since<br/>transplantation?"}
    n2{"Height below the third<br/>percentile and velocity below<br/>the 25th without spontaneous<br/>catch-up?"}
    n3{"Can the transplant team use<br/>steroid-free immunosuppression?"}
    n4["Review steroid-sparing<br/>management and follow growth"]
    n5["Monitor growth without starting<br/>growth hormone during the first<br/>year"]
    n6["Continue follow-up and reassess<br/>the growth trajectory"]
    n7["Review contraindications and<br/>discuss starting growth hormone<br/>with the specialist team and<br/>family"]
    n0 --> n1
    n1 -->|"Yes"| n2
    n1 -->|"No"| n5
    n2 -->|"Yes"| n3
    n2 -->|"No"| n6
    n3 -->|"Yes"| n4
    n3 -->|"No"| n7
```

Independent adaptation of selected text from [Drube et al. (2019)](https://doi.org/10.1038/s41581-019-0161-4) under [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/). Decisions are condensed and reworded for this diagram.
