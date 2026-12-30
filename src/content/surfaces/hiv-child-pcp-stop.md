---
title: "Stopping primary Pneumocystis prophylaxis in children"
license: us-government-work
diagram:
  summary: "Confirm sustained immune recovery or review a limited exception for intolerance."
  topic: Children and adolescents
  status: draft
  drafted: 2026-12-30
  conditions: [{"name": "Pneumocystis pneumonia"}, {"name": "HIV infection"}]
  specialties: ["Paediatrics", "Infectious diseases"]
  systems: ["Immune system"]
  stages: ["Follow-up"]
  patients: ["Children", "Adolescents"]
  boxes:
    n0: ["nih-hiv-oi-child/hiv-child-pcp-stop-1"]
    n1: ["nih-hiv-oi-child/hiv-child-pcp-stop-2"]
    n2: ["nih-hiv-oi-child/hiv-child-pcp-stop-3"]
    n3: ["nih-hiv-oi-child/hiv-child-pcp-stop-4"]
    n4: ["nih-hiv-oi-child/hiv-child-pcp-stop-5"]
    n5: ["nih-hiv-oi-child/hiv-child-pcp-stop-6"]
    n6: ["nih-hiv-oi-child/hiv-child-pcp-stop-7"]
    n7: ["nih-hiv-oi-child/hiv-child-pcp-stop-8"]
    n8: ["nih-hiv-oi-child/hiv-child-pcp-stop-9"]
columns:
  - kind: text
    id: tx
    title: Diagram
    items:
      - { id: body, body: true, title: "Stopping primary Pneumocystis prophylaxis in children" }
  - { kind: evidence, id: ev, title: Recommendations }
links: []
---

```mermaid
flowchart TD
    n0["Child aged at least 1 year<br/>receiving primary prophylaxis"]
    n1{"Stable antiretroviral treatment<br/>for at least 6 months?"}
    n2{"Which CD4 threshold has been<br/>maintained for more than 3<br/>consecutive months?"}
    n3{"At least 500 cells per cubic<br/>millimetre or, if count<br/>unavailable, at least 22<br/>percent?"}
    n4{"At least 200 cells per cubic<br/>millimetre or, if count<br/>unavailable, at least 14<br/>percent?"}
    n5["Discontinue primary prophylaxis<br/>and monitor CD4"]
    n6["Maintain prevention and<br/>reassess with the treating team"]
    n7{"Intolerant of prophylaxis with<br/>CD4 of 101 to 200 and<br/>undetectable HIV RNA for over 6<br/>months?"}
    n8["Discuss stopping with a<br/>specialist given limited<br/>evidence"]
    n0 --> n1
    n1 -->|"Yes"| n2
    n1 -->|"No"| n6
    n2 -->|"Age 1 to under 6"| n3
    n2 -->|"Age 6 or older"| n4
    n3 -->|"Yes"| n5
    n3 -->|"No"| n6
    n4 -->|"Yes"| n5
    n4 -->|"No"| n7
    n7 -->|"Yes"| n8
    n7 -->|"No"| n6
```

Independent clinical draft based on US panel recommendations. Check the current guidance with the treating HIV team.
