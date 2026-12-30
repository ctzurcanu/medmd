---
title: "Individualising glucose targets in kidney disease"
license: cc-by-4.0
diagram:
  summary: "Weigh hypoglycaemia, life expectancy and prevention goals in adults with diabetes who are not on dialysis."
  topic: Kidneys and urinary tract
  status: draft
  drafted: 2026-12-30
  conditions: [{"name": "Chronic kidney disease"}, {"name": "Diabetes mellitus"}]
  specialties: ["Nephrology", "Nutrition"]
  systems: ["Urinary system", "Endocrine system"]
  stages: ["Follow-up"]
  patients: ["Adults"]
  boxes:
    n0: ["cari-ckd-diabetes/ckd-glucose-monitoring-1"]
    n1: ["cari-ckd-diabetes/ckd-glucose-monitoring-2"]
    n2: ["cari-ckd-diabetes/ckd-glucose-monitoring-3"]
    n3: ["cari-ckd-diabetes/ckd-glucose-monitoring-4"]
    n4: ["cari-ckd-diabetes/ckd-glucose-monitoring-5"]
    n5: ["cari-ckd-diabetes/ckd-glucose-monitoring-6"]
    n6: ["cari-ckd-diabetes/ckd-glucose-monitoring-7"]
columns:
  - kind: text
    id: tx
    title: Diagram
    items:
      - { id: body, body: true, title: "Individualising glucose targets in kidney disease" }
  - { kind: evidence, id: ev, title: Recommendations }
links: []
---

```mermaid
flowchart TD
    n0["Review HbA1c, recognising<br/>reduced reliability in advanced<br/>kidney disease"]
    n1["Agree an individual HbA1c goal<br/>within the 6.5 to 8 percent<br/>range"]
    n2{"Frequent hypoglycaemia,<br/>multiple illnesses or short<br/>life expectancy?"}
    n3["Discuss a target towards the<br/>higher end of the range"]
    n4{"Is long-term prevention the<br/>priority and can a lower target<br/>be reached safely?"}
    n5["Consider a target towards the<br/>lower end"]
    n6["Confirm the target and<br/>monitoring plan with the<br/>patient"]
    n0 --> n1
    n1 --> n2
    n2 -->|"Yes"| n3
    n2 -->|"No"| n4
    n3 --> n6
    n4 -->|"Yes"| n5
    n4 -->|"No"| n6
    n5 --> n6
```

Adapted from Wallace et al., Internal Medicine Journal, [Caring for Australians and New Zealanders with kidney Impairment guidelines commentary on the Kidney Disease: Improving Global Outcomes clinical practice guideline for management of diabetes and chronic kidney disease](https://doi.org/10.1111/imj.70317), [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/). MedMD selected and reworded the recommendations for this flowchart.
