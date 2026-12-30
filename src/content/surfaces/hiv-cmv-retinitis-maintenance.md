---
title: "Stopping CMV retinitis maintenance"
license: us-government-work
diagram:
  summary: "Confirm retinal inactivity and immune recovery before stopping anti-CMV treatment."
  topic: Infections
  status: draft
  drafted: 2026-12-30
  conditions: [{"name": "HIV infection"}, {"name": "Cytomegalovirus retinitis"}]
  specialties: ["Infectious diseases", "Ophthalmology"]
  systems: ["Immune system", "Sense organs"]
  stages: ["Follow-up"]
  patients: ["Adults", "Adolescents"]
  boxes:
    n0: ["nih-hiv-oi-adult/hiv-cmv-retinitis-maintenance-1"]
    n1: ["nih-hiv-oi-adult/hiv-cmv-retinitis-maintenance-2"]
    n2: ["nih-hiv-oi-adult/hiv-cmv-retinitis-maintenance-3"]
    n3: ["nih-hiv-oi-adult/hiv-cmv-retinitis-maintenance-4"]
    n4: ["nih-hiv-oi-adult/hiv-cmv-retinitis-maintenance-5"]
columns:
  - kind: text
    id: tx
    title: Diagram
    items:
      - { id: body, body: true, title: "Stopping CMV retinitis maintenance" }
  - { kind: evidence, id: ev, title: Recommendations }
links: []
---

```mermaid
flowchart TD
    n0{"At least 3 months of CMV<br/>treatment and inactive retinal<br/>lesions?"}
    n1{"CD4 at least 100 cells per<br/>cubic millimetre for at least 3<br/>months on HIV therapy?"}
    n2["Consult ophthalmology before<br/>stopping maintenance"]
    n3["Monitor closely for relapse and<br/>restart maintenance if CD4<br/>falls below 100"]
    n4["Continue ophthalmic treatment<br/>and reassess eligibility"]
    n0 -->|"Yes"| n1
    n0 -->|"No"| n4
    n1 -->|"Yes"| n2
    n1 -->|"No"| n4
    n2 --> n3
```

Independent clinical draft based on US panel recommendations. Check the current guidance with the treating HIV team.
