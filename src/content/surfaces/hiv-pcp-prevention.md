---
title: "Preventing a first episode of Pneumocystis pneumonia"
license: us-government-work
diagram:
  summary: "Check current HIV treatment and whether another medicine already provides protection."
  topic: Infections
  status: draft
  drafted: 2026-12-30
  conditions: [{"name": "HIV infection"}, {"name": "Pneumocystis pneumonia"}]
  specialties: ["Infectious diseases", "Pulmonology"]
  systems: ["Immune system", "Respiratory system"]
  stages: ["Prevention"]
  patients: ["Adults", "Adolescents"]
  boxes:
    n0: ["nih-hiv-oi-adult/hiv-pcp-prevention-1"]
    n1: ["nih-hiv-oi-adult/hiv-pcp-prevention-2"]
    n2: ["nih-hiv-oi-adult/hiv-pcp-prevention-3"]
    n3: ["nih-hiv-oi-adult/hiv-pcp-prevention-4"]
    n4: ["nih-hiv-oi-adult/hiv-pcp-prevention-5"]
    n5: ["nih-hiv-oi-adult/hiv-pcp-prevention-6"]
    n6: ["nih-hiv-oi-adult/hiv-pcp-prevention-7"]
    n7: ["nih-hiv-oi-adult/hiv-pcp-prevention-8"]
columns:
  - kind: text
    id: tx
    title: Diagram
    items:
      - { id: body, body: true, title: "Preventing a first episode of Pneumocystis pneumonia" }
  - { kind: evidence, id: ev, title: Recommendations }
links: []
---

```mermaid
flowchart TD
    n0["No prior Pneumocystis pneumonia"]
    n1{"Already taking pyrimethamine<br/>with sulfadiazine for<br/>toxoplasmosis?"}
    n2["No additional Pneumocystis<br/>prophylaxis is needed on that<br/>combination"]
    n3{"Is the patient untreated or<br/>just starting antiretrovirals?"}
    n4{"Is CD4 below 200 cells per<br/>cubic millimetre?"}
    n5{"Is CD4 below 100, or 100 to 200<br/>with detectable HIV RNA?"}
    n6["Provide prophylaxis, preferably<br/>trimethoprim with<br/>sulfamethoxazole if appropriate"]
    n7["Reassess if CD4 or viral<br/>suppression changes"]
    n0 --> n1
    n1 -->|"Yes"| n2
    n1 -->|"No"| n3
    n3 -->|"Yes"| n4
    n3 -->|"Already on therapy"| n5
    n4 -->|"Yes"| n6
    n4 -->|"No"| n7
    n5 -->|"Yes"| n6
    n5 -->|"No"| n7
```

Independent clinical draft based on US panel recommendations. Check the current guidance with the treating HIV team.
