---
title: "Starting Pneumocystis prophylaxis after infancy"
license: us-government-work
diagram:
  summary: "Use the age-specific CD4 threshold and substitute a percentage only when the count is unavailable."
  topic: Children and adolescents
  status: draft
  drafted: 2026-12-30
  conditions: [{"name": "Pneumocystis pneumonia"}, {"name": "HIV infection"}]
  specialties: ["Paediatrics", "Infectious diseases"]
  systems: ["Immune system"]
  stages: ["Prevention"]
  patients: ["Children", "Adolescents"]
  boxes:
    n0: ["nih-hiv-oi-child/hiv-child-pcp-start-1"]
    n1: ["nih-hiv-oi-child/hiv-child-pcp-start-2"]
    n2: ["nih-hiv-oi-child/hiv-child-pcp-start-3"]
    n3: ["nih-hiv-oi-child/hiv-child-pcp-start-4"]
    n4: ["nih-hiv-oi-child/hiv-child-pcp-start-5"]
    n5: ["nih-hiv-oi-child/hiv-child-pcp-start-6"]
columns:
  - kind: text
    id: tx
    title: Diagram
    items:
      - { id: body, body: true, title: "Starting Pneumocystis prophylaxis after infancy" }
  - { kind: evidence, id: ev, title: Recommendations }
links: []
---

```mermaid
flowchart TD
    n0["Child with HIV aged at least 1<br/>year and no prior Pneumocystis<br/>pneumonia"]
    n1{"How old is the child?"}
    n2{"CD4 below 500 cells per cubic<br/>millimetre or, if unavailable,<br/>below 22 percent?"}
    n3{"CD4 below 200 cells per cubic<br/>millimetre or, if unavailable,<br/>below 14 percent?"}
    n4["Offer primary prophylaxis,<br/>preferably trimethoprim with<br/>sulfamethoxazole if tolerated"]
    n5["Recheck eligibility with<br/>changes in age or immune status"]
    n0 --> n1
    n1 -->|"Under 6 years"| n2
    n1 -->|"At least 6 years"| n3
    n2 -->|"Yes"| n4
    n2 -->|"No"| n5
    n3 -->|"Yes"| n4
    n3 -->|"No"| n5
```

Independent clinical draft based on US panel recommendations. Check the current guidance with the treating HIV team.
