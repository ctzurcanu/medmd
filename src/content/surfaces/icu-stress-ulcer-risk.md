---
title: "Stress ulcer prevention during critical illness"
license: cc-by-4.0
diagram:
  summary: "Review bleeding risk even after enteral feeding starts. The feeding-specific recommendations have very low certainty."
  topic: Emergencies and surgery
  status: draft
  drafted: 2026-12-30
  conditions: [{"name": "Stress ulcer"}]
  specialties: ["Intensive care", "Gastroenterology"]
  systems: ["Digestive system"]
  stages: ["Prevention"]
  patients: ["Adults"]
  boxes:
    n0: ["icu-stress-ulcer-prevention/icu-stress-ulcer-risk-1"]
    n1: ["icu-stress-ulcer-prevention/icu-stress-ulcer-risk-2"]
    n2: ["icu-stress-ulcer-prevention/icu-stress-ulcer-risk-3"]
    n3: ["icu-stress-ulcer-prevention/icu-stress-ulcer-risk-4"]
    n4: ["icu-stress-ulcer-prevention/icu-stress-ulcer-risk-5"]
    n5: ["icu-stress-ulcer-prevention/icu-stress-ulcer-risk-6"]
    n6: ["icu-stress-ulcer-prevention/icu-stress-ulcer-risk-7"]
    n7: ["icu-stress-ulcer-prevention/icu-stress-ulcer-risk-8"]
columns:
  - kind: text
    id: tx
    title: Diagram
    items:
      - { id: body, body: true, title: "Stress ulcer prevention during critical illness" }
  - { kind: evidence, id: ev, title: Recommendations }
links: []
---

```mermaid
flowchart TD
    n0["Critically ill adult without an<br/>independent indication for acid<br/>suppression"]
    n1{"Coagulopathy, shock or chronic<br/>liver disease?"}
    n2["Consider stress ulcer<br/>prophylaxis"]
    n3{"Receiving enteral nutrition?"}
    n4{"High risk of upper<br/>gastrointestinal bleeding<br/>despite feeding?"}
    n5["Prefer a low-dose proton pump<br/>inhibitor or H2 blocker to<br/>sucralfate and choose the route<br/>by clinical feasibility"]
    n6["Review individual bleeding risk<br/>under the unit protocol"]
    n7["For low-risk enterally fed<br/>adults the panel suggests<br/>avoiding routine prophylaxis"]
    n0 --> n1
    n1 -->|"Yes"| n2
    n1 -->|"No"| n3
    n2 --> n5
    n3 -->|"Yes"| n4
    n3 -->|"No"| n6
    n4 -->|"Yes"| n2
    n4 -->|"No"| n7
```

Independent adaptation of selected text from [Amer et al. (2026)](https://doi.org/10.1111/aas.70201) under [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/). Decisions are condensed and reworded for this diagram.
