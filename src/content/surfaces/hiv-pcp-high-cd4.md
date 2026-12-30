---
title: "Pneumocystis pneumonia above a CD4 count of 200"
license: us-government-work
diagram:
  summary: "Decide how long to continue secondary prevention after pneumonia despite a higher CD4 count."
  topic: Infections
  status: draft
  drafted: 2026-12-30
  conditions: [{"name": "HIV infection"}, {"name": "Pneumocystis pneumonia"}]
  specialties: ["Infectious diseases", "Pulmonology"]
  systems: ["Immune system", "Respiratory system"]
  stages: ["Prevention"]
  patients: ["Adults", "Adolescents"]
  boxes:
    n0: ["nih-hiv-oi-adult/hiv-pcp-high-cd4-1"]
    n1: ["nih-hiv-oi-adult/hiv-pcp-high-cd4-2"]
    n2: ["nih-hiv-oi-adult/hiv-pcp-high-cd4-3"]
    n3: ["nih-hiv-oi-adult/hiv-pcp-high-cd4-4"]
    n4: ["nih-hiv-oi-adult/hiv-pcp-high-cd4-5"]
    n5: ["nih-hiv-oi-adult/hiv-pcp-high-cd4-6"]
columns:
  - kind: text
    id: tx
    title: Diagram
    items:
      - { id: body, body: true, title: "Pneumocystis pneumonia above a CD4 count of 200" }
  - { kind: evidence, id: ev, title: Recommendations }
links: []
---

```mermaid
flowchart TD
    n0["Pneumocystis pneumonia occurred<br/>with CD4 above 200 cells per<br/>cubic millimetre"]
    n1{"Was the patient on<br/>antiretroviral treatment at the<br/>time?"}
    n2["Continue prophylaxis for life<br/>even after further CD4 recovery"]
    n3{"Has treatment now kept HIV RNA<br/>undetectable for at least 3 to<br/>6 months?"}
    n4["Consider stopping secondary<br/>prophylaxis with specialist<br/>follow-up"]
    n5["Continue prophylaxis while<br/>working towards sustained<br/>suppression"]
    n0 --> n1
    n1 -->|"Yes"| n2
    n1 -->|"No"| n3
    n3 -->|"Yes"| n4
    n3 -->|"No"| n5
```

Independent clinical draft based on US panel recommendations. Check the current guidance with the treating HIV team.
