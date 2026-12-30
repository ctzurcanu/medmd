---
title: "Opportunistic infection medicines after evacuation"
license: us-government-work
diagram:
  summary: "Restore prophylaxis and active infection treatment alongside antiretroviral therapy."
  topic: Infections
  status: draft
  drafted: 2026-12-30
  conditions: [{"name": "HIV infection"}]
  specialties: ["Infectious diseases", "Emergency medicine"]
  systems: ["Immune system"]
  stages: ["Treatment"]
  patients: ["Adults", "Adolescents", "Children"]
  boxes:
    n0: ["nih-hiv-disaster/hiv-disaster-infection-medicines-1"]
    n1: ["nih-hiv-disaster/hiv-disaster-infection-medicines-2"]
    n2: ["nih-hiv-disaster/hiv-disaster-infection-medicines-3"]
    n3: ["nih-hiv-disaster/hiv-disaster-infection-medicines-4"]
    n4: ["nih-hiv-disaster/hiv-disaster-infection-medicines-5"]
    n5: ["nih-hiv-disaster/hiv-disaster-infection-medicines-6"]
columns:
  - kind: text
    id: tx
    title: Diagram
    items:
      - { id: body, body: true, title: "Opportunistic infection medicines after evacuation" }
  - { kind: evidence, id: ev, title: Recommendations }
links: []
---

```mermaid
flowchart TD
    n0["Displaced person with HIV<br/>taking treatment or prophylaxis<br/>for an opportunistic infection"]
    n1{"Are the medicine and indication<br/>confirmed?"}
    n2{"Are the medicines available?"}
    n3["Continue or restart promptly<br/>and arrange ongoing supplies"]
    n4["Consult an HIV specialist<br/>promptly for an age-appropriate<br/>alternative for the same<br/>indication"]
    n5["Confirm the regimen with the<br/>treating team using pharmacy<br/>records and infection history"]
    n0 --> n1
    n1 -->|"Yes"| n2
    n1 -->|"No"| n5
    n2 -->|"Yes"| n3
    n2 -->|"No"| n4
    n5 --> n2
```

Independent clinical draft based on US panel recommendations. For temporary care during disaster displacement. Check the current guidance with the treating HIV team.
