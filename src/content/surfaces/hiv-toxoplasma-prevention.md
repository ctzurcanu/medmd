---
title: "Preventing a first episode of toxoplasma encephalitis"
license: us-government-work
diagram:
  summary: "Combine toxoplasma and Pneumocystis prevention when both are needed."
  topic: Infections
  status: draft
  drafted: 2026-12-30
  conditions: [{"name": "HIV infection"}, {"name": "Toxoplasmosis"}]
  specialties: ["Infectious diseases"]
  systems: ["Immune system"]
  stages: ["Prevention"]
  patients: ["Adults", "Adolescents"]
  boxes:
    n0: ["nih-hiv-oi-adult/hiv-toxoplasma-prevention-1"]
    n1: ["nih-hiv-oi-adult/hiv-toxoplasma-prevention-2"]
    n2: ["nih-hiv-oi-adult/hiv-toxoplasma-prevention-3"]
    n3: ["nih-hiv-oi-adult/hiv-toxoplasma-prevention-4"]
    n4: ["nih-hiv-oi-adult/hiv-toxoplasma-prevention-5"]
    n5: ["nih-hiv-oi-adult/hiv-toxoplasma-prevention-6"]
    n6: ["nih-hiv-oi-adult/hiv-toxoplasma-prevention-7"]
    n7: ["nih-hiv-oi-adult/hiv-toxoplasma-prevention-8"]
columns:
  - kind: text
    id: tx
    title: Diagram
    items:
      - { id: body, body: true, title: "Preventing a first episode of toxoplasma encephalitis" }
  - { kind: evidence, id: ev, title: Recommendations }
links: []
---

```mermaid
flowchart TD
    n0["Positive Toxoplasma IgG without<br/>previous encephalitis"]
    n1{"Is CD4 below 100 cells per<br/>cubic millimetre?"}
    n2["Start primary prophylaxis that<br/>also covers Pneumocystis"]
    n3{"Can the patient take<br/>trimethoprim with<br/>sulfamethoxazole?"}
    n4["Prefer daily trimethoprim with<br/>sulfamethoxazole"]
    n5["Monitor for falling CD4 and<br/>assess Pneumocystis risk<br/>separately"]
    n6["Select a suitable alternative<br/>active against both infections<br/>with the HIV team"]
    n7["Stop after CD4 exceeds 200 for<br/>more than 3 months with<br/>sustained undetectable HIV RNA"]
    n0 --> n1
    n1 -->|"Yes"| n2
    n1 -->|"No"| n5
    n2 --> n3
    n3 -->|"Yes"| n4
    n3 -->|"No"| n6
    n4 --> n7
    n6 --> n7
```

Independent clinical draft based on US panel recommendations. Check the current guidance with the treating HIV team.
