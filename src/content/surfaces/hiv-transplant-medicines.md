---
title: "HIV treatment before transplantation"
license: us-government-work
diagram:
  summary: "Reduce interactions with transplant immunosuppression while maintaining HIV control."
  topic: Infections
  status: draft
  drafted: 2026-12-30
  conditions: [{"name": "HIV infection"}]
  specialties: ["Infectious diseases", "Pharmacy"]
  systems: ["Immune system"]
  stages: ["Treatment"]
  patients: ["Adults", "Adolescents"]
  boxes:
    n0: ["nih-hiv-adult/hiv-transplant-medicines-1"]
    n1: ["nih-hiv-adult/hiv-transplant-medicines-2"]
    n2: ["nih-hiv-adult/hiv-transplant-medicines-3"]
    n3: ["nih-hiv-adult/hiv-transplant-medicines-4"]
    n4: ["nih-hiv-adult/hiv-transplant-medicines-5"]
    n5: ["nih-hiv-adult/hiv-transplant-medicines-6"]
columns:
  - kind: text
    id: tx
    title: Diagram
    items:
      - { id: body, body: true, title: "HIV treatment before transplantation" }
  - { kind: evidence, id: ev, title: Recommendations }
links: []
---

```mermaid
flowchart TD
    n0["Review antiretroviral and<br/>planned transplant medicines<br/>with a pharmacist"]
    n1{"Is a change needed to avoid<br/>major interactions?"}
    n2["Generally avoid pharmacokinetic<br/>boosters, protease inhibitors<br/>and strong CYP3A inducers"]
    n3["Prefer a suitable unboosted<br/>oral second-generation<br/>integrase regimen and switch<br/>several weeks before transplant<br/>where possible"]
    n4["Confirm efficacy and<br/>tolerability and plan for<br/>uninterrupted therapy"]
    n5["Monitor immunosuppressant<br/>levels in every recipient,<br/>especially after interaction<br/>changes"]
    n0 --> n1
    n1 -->|"Yes"| n2
    n1 -->|"No"| n4
    n2 --> n3
    n3 --> n4
    n4 --> n5
```

Independent clinical draft based on US panel recommendations. Check the current guidance with the treating HIV team.
