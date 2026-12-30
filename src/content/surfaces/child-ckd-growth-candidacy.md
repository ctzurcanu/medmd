---
title: "Growth hormone assessment in children with kidney disease"
license: cc-by-4.0
diagram:
  summary: "Consider growth potential and height velocity after correcting treatable causes of poor growth."
  topic: Children and adolescents
  status: draft
  drafted: 2026-12-30
  conditions: [{"name": "Growth failure"}, {"name": "Chronic kidney disease"}]
  specialties: ["Nephrology", "Endocrinology"]
  systems: ["Urinary system", "Endocrine system"]
  stages: ["Treatment"]
  patients: ["Children", "Adolescents"]
  boxes:
    n0: ["espn-ckd-growth/child-ckd-growth-candidacy-1"]
    n1: ["espn-ckd-growth/child-ckd-growth-candidacy-2"]
    n2: ["espn-ckd-growth/child-ckd-growth-candidacy-3"]
    n3: ["espn-ckd-growth/child-ckd-growth-candidacy-4"]
    n4: ["espn-ckd-growth/child-ckd-growth-candidacy-5"]
    n5: ["espn-ckd-growth/child-ckd-growth-candidacy-6"]
    n6: ["espn-ckd-growth/child-ckd-growth-candidacy-7"]
columns:
  - kind: text
    id: tx
    title: Diagram
    items:
      - { id: body, body: true, title: "Growth hormone assessment in children with kidney disease" }
  - { kind: evidence, id: ev, title: Recommendations }
links: []
---

```mermaid
flowchart TD
    n0["Child over six months with<br/>stage 3 to 5 chronic kidney<br/>disease or receiving dialysis,<br/>before transplant"]
    n1["Confirm serial measurements,<br/>address reversible factors and<br/>assess remaining growth<br/>potential"]
    n2{"Growth potential with<br/>persistent height velocity<br/>below the 25th percentile?"}
    n3{"Height below the third<br/>percentile for age and sex?"}
    n4["Discuss candidacy for growth<br/>hormone with the family after<br/>checking contraindications"]
    n5["Between the third and tenth<br/>percentiles, consider<br/>specialist assessment under the<br/>weaker recommendation"]
    n6["Review other causes and<br/>continue growth monitoring"]
    n0 --> n1
    n1 --> n2
    n2 -->|"Yes"| n3
    n2 -->|"No"| n6
    n3 -->|"Yes"| n4
    n3 -->|"No"| n5
```

Independent adaptation of selected text from [Drube et al. (2019)](https://doi.org/10.1038/s41581-019-0161-4) under [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/). Decisions are condensed and reworded for this diagram.
