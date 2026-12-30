---
title: "CD4 monitoring during HIV treatment"
license: us-government-work
diagram:
  summary: "Use the duration of suppression and the current CD4 count to set the next review."
  topic: Infections
  status: draft
  drafted: 2026-12-30
  conditions: [{"name": "HIV infection"}]
  specialties: ["Infectious diseases"]
  systems: ["Immune system"]
  stages: ["Follow-up"]
  patients: ["Adults", "Adolescents"]
  boxes:
    n0: ["nih-hiv-adult/hiv-cd4-interval-1"]
    n1: ["nih-hiv-adult/hiv-cd4-interval-2"]
    n2: ["nih-hiv-adult/hiv-cd4-interval-3"]
    n3: ["nih-hiv-adult/hiv-cd4-interval-4"]
    n4: ["nih-hiv-adult/hiv-cd4-interval-5"]
    n5: ["nih-hiv-adult/hiv-cd4-interval-6"]
    n6: ["nih-hiv-adult/hiv-cd4-interval-7"]
    n7: ["nih-hiv-adult/hiv-cd4-interval-8"]
    n8: ["nih-hiv-adult/hiv-cd4-interval-9"]
    n9: ["nih-hiv-adult/hiv-cd4-interval-10"]
    n10: ["nih-hiv-adult/hiv-cd4-interval-11"]
columns:
  - kind: text
    id: tx
    title: Diagram
    items:
      - { id: body, body: true, title: "CD4 monitoring during HIV treatment" }
  - { kind: evidence, id: ev, title: Recommendations }
links: []
---

```mermaid
flowchart TD
    n0{"New HIV symptoms or treatment<br/>likely to lower CD4 cells?"}
    n1["Check sooner as indicated and<br/>reassess infection prophylaxis"]
    n2{"Is viral suppression<br/>maintained?"}
    n3["Monitor CD4 every 3 to 6 months<br/>and address viraemia"]
    n4{"How long has treatment<br/>suppressed HIV?"}
    n5{"CD4 below 300 cells per cubic<br/>millimetre?"}
    n6["Check every 3 to 4 months"]
    n7["Check every 6 months"]
    n8{"CD4 still below 300 cells per<br/>cubic millimetre?"}
    n9["Consider reducing to six-month<br/>checks in selected patients"]
    n10["CD4 monitoring is optional<br/>unless clinically indicated"]
    n0 -->|"Yes"| n1
    n0 -->|"No"| n2
    n2 -->|"Yes"| n4
    n2 -->|"No"| n3
    n4 -->|"First 1 to 2 years"| n5
    n4 -->|"Beyond this period"| n8
    n5 -->|"Yes"| n6
    n5 -->|"No"| n7
    n8 -->|"Yes"| n9
    n8 -->|"No"| n10
```

Independent clinical draft based on US panel recommendations. Check the current guidance with the treating HIV team.
