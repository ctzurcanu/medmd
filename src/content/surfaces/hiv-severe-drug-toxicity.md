---
title: "Severe antiretroviral toxicity"
license: us-government-work
diagram:
  summary: "Coordinate cessation and replacement after a severe reaction to HIV therapy."
  topic: Infections
  status: draft
  drafted: 2026-12-30
  conditions: [{"name": "HIV infection"}]
  specialties: ["Infectious diseases", "Pharmacy"]
  systems: ["Immune system"]
  stages: ["Treatment"]
  patients: ["Adults", "Adolescents"]
  boxes:
    n0: ["nih-hiv-adult/hiv-severe-drug-toxicity-1"]
    n1: ["nih-hiv-adult/hiv-severe-drug-toxicity-2"]
    n2: ["nih-hiv-adult/hiv-severe-drug-toxicity-3"]
    n3: ["nih-hiv-adult/hiv-severe-drug-toxicity-4"]
    n4: ["nih-hiv-adult/hiv-severe-drug-toxicity-5"]
columns:
  - kind: text
    id: tx
    title: Diagram
    items:
      - { id: body, body: true, title: "Severe antiretroviral toxicity" }
  - { kind: evidence, id: ev, title: Recommendations }
links: []
---

```mermaid
flowchart TD
    n0["Suspected severe or<br/>life-threatening toxicity<br/>during oral HIV treatment"]
    n1["Stop all regimen components<br/>together and arrange urgent<br/>clinical care"]
    n2{"Has the toxicity resolved?"}
    n3["Start a complete replacement<br/>regimen that excludes the<br/>responsible medicine"]
    n4["Continue urgent management and<br/>prepare a safe replacement with<br/>the HIV team"]
    n0 --> n1
    n1 --> n2
    n2 -->|"Yes"| n3
    n2 -->|"No"| n4
```

Independent clinical draft based on US panel recommendations. Check the current guidance with the treating HIV team.
