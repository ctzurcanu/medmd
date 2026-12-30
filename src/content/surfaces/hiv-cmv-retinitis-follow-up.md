---
title: "Eye examinations during CMV retinitis treatment"
license: us-government-work
diagram:
  summary: "Monitor both eyes for progression, retinal detachment and inflammation during immune recovery."
  topic: Infections
  status: draft
  drafted: 2026-12-30
  conditions: [{"name": "HIV infection"}, {"name": "Cytomegalovirus retinitis"}]
  specialties: ["Infectious diseases", "Ophthalmology"]
  systems: ["Immune system", "Sense organs"]
  stages: ["Follow-up"]
  patients: ["Adults", "Adolescents"]
  boxes:
    n0: ["nih-hiv-oi-adult/hiv-cmv-retinitis-follow-up-1"]
    n1: ["nih-hiv-oi-adult/hiv-cmv-retinitis-follow-up-2"]
    n2: ["nih-hiv-oi-adult/hiv-cmv-retinitis-follow-up-3"]
    n3: ["nih-hiv-oi-adult/hiv-cmv-retinitis-follow-up-4"]
    n4: ["nih-hiv-oi-adult/hiv-cmv-retinitis-follow-up-5"]
    n5: ["nih-hiv-oi-adult/hiv-cmv-retinitis-follow-up-6"]
    n6: ["nih-hiv-oi-adult/hiv-cmv-retinitis-follow-up-7"]
    n7: ["nih-hiv-oi-adult/hiv-cmv-retinitis-follow-up-8"]
columns:
  - kind: text
    id: tx
    title: Diagram
    items:
      - { id: body, body: true, title: "Eye examinations during CMV retinitis treatment" }
  - { kind: evidence, id: ev, title: Recommendations }
links: []
---

```mermaid
flowchart TD
    n0["Examine both dilated eyes at<br/>diagnosis and 2 weeks after<br/>starting therapy"]
    n1["Use serial retinal photographs<br/>where available"]
    n2{"Has CD4 reached at least 100<br/>cells per cubic millimetre for<br/>3 months?"}
    n3["Consider reducing examinations<br/>to every 3 months"]
    n4["Examine monthly during<br/>treatment"]
    n5{"Stable CD4 above 100 with<br/>undetectable HIV RNA and<br/>prolonged lesion inactivity?"}
    n6["Maintain at least annual review<br/>and repeat examination if<br/>immune recovery is lost"]
    n7["Continue closer ophthalmology<br/>follow-up"]
    n0 --> n1
    n1 --> n2
    n2 -->|"Yes"| n3
    n2 -->|"No"| n4
    n3 --> n5
    n5 -->|"Yes"| n6
    n5 -->|"No"| n7
```

Independent clinical draft based on US panel recommendations. Check the current guidance with the treating HIV team.
