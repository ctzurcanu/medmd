---
title: "Early review after changing HIV therapy in children"
license: us-government-work
diagram:
  summary: "Schedule clinical and laboratory checks when a child starts treatment or changes regimen."
  topic: Children and adolescents
  status: draft
  drafted: 2026-12-30
  conditions: [{"name": "HIV infection"}]
  specialties: ["Paediatrics", "Infectious diseases"]
  systems: ["Immune system"]
  stages: ["Follow-up"]
  patients: ["Children", "Adolescents"]
  boxes:
    n0: ["nih-hiv-paediatric/hiv-child-treatment-checks-1"]
    n1: ["nih-hiv-paediatric/hiv-child-treatment-checks-2"]
    n2: ["nih-hiv-paediatric/hiv-child-treatment-checks-3"]
    n3: ["nih-hiv-paediatric/hiv-child-treatment-checks-4"]
    n4: ["nih-hiv-paediatric/hiv-child-treatment-checks-5"]
    n5: ["nih-hiv-paediatric/hiv-child-treatment-checks-6"]
columns:
  - kind: text
    id: tx
    title: Diagram
    items:
      - { id: body, body: true, title: "Early review after changing HIV therapy in children" }
  - { kind: evidence, id: ev, title: Recommendations }
links: []
---

```mermaid
flowchart TD
    n0["Start or change a child’s<br/>antiretroviral regimen"]
    n1["Review adherence and adverse<br/>effects within 1 to 2 weeks"]
    n2["Check viral load and laboratory<br/>markers of toxicity at 2 to 4<br/>weeks"]
    n3{"Concern about deterioration or<br/>an abnormal result?"}
    n4["Assess promptly and repeat<br/>viral load and CD4 measurements<br/>as indicated"]
    n5["Review adherence, efficacy and<br/>toxicity with viral load every<br/>3 to 4 months"]
    n0 --> n1
    n1 --> n2
    n2 --> n3
    n3 -->|"Yes"| n4
    n3 -->|"No"| n5
```

Independent clinical draft based on US panel recommendations. Check the current guidance with the treating HIV team.
