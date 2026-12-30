---
title: "Stopping primary Pneumocystis prophylaxis"
license: us-government-work
diagram:
  summary: "Reassess primary prevention after immune recovery on antiretroviral therapy."
  topic: Infections
  status: draft
  drafted: 2026-12-30
  conditions: [{"name": "HIV infection"}, {"name": "Pneumocystis pneumonia"}]
  specialties: ["Infectious diseases", "Pulmonology"]
  systems: ["Immune system", "Respiratory system"]
  stages: ["Follow-up"]
  patients: ["Adults", "Adolescents"]
  boxes:
    n0: ["nih-hiv-oi-adult/hiv-pcp-primary-review-1"]
    n1: ["nih-hiv-oi-adult/hiv-pcp-primary-review-2"]
    n2: ["nih-hiv-oi-adult/hiv-pcp-primary-review-3"]
    n3: ["nih-hiv-oi-adult/hiv-pcp-primary-review-4"]
    n4: ["nih-hiv-oi-adult/hiv-pcp-primary-review-5"]
    n5: ["nih-hiv-oi-adult/hiv-pcp-primary-review-6"]
    n6: ["nih-hiv-oi-adult/hiv-pcp-primary-review-7"]
columns:
  - kind: text
    id: tx
    title: Diagram
    items:
      - { id: body, body: true, title: "Stopping primary Pneumocystis prophylaxis" }
  - { kind: evidence, id: ev, title: Recommendations }
links: []
---

```mermaid
flowchart TD
    n0["Taking prophylaxis to prevent a<br/>first episode"]
    n1{"Has CD4 risen from below 200 to<br/>at least 200 cells per cubic<br/>millimetre for at least 3<br/>months?"}
    n2["Discontinue primary prophylaxis"]
    n3{"Is CD4 between 100 and 200 with<br/>undetectable HIV RNA sustained<br/>for 3 to 6 months?"}
    n4["Consider stopping with the<br/>treating team"]
    n5["Continue prophylaxis and review<br/>immune recovery"]
    n6["After stopping, restart if CD4<br/>falls below 100 or is 100 to<br/>200 with detectable HIV RNA"]
    n0 --> n1
    n1 -->|"Yes"| n2
    n1 -->|"No"| n3
    n2 --> n6
    n3 -->|"Yes"| n4
    n3 -->|"No"| n5
    n4 --> n6
```

Independent clinical draft based on US panel recommendations. Check the current guidance with the treating HIV team.
