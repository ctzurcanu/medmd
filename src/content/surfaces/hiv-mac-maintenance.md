---
title: "Ending maintenance after disseminated MAC"
license: us-government-work
diagram:
  summary: "Review symptoms, treatment duration and immune recovery after disseminated infection."
  topic: Infections
  status: draft
  drafted: 2026-12-30
  conditions: [{"name": "HIV infection"}, {"name": "Disseminated Mycobacterium avium complex"}]
  specialties: ["Infectious diseases"]
  systems: ["Immune system"]
  stages: ["Follow-up"]
  patients: ["Adults", "Adolescents"]
  boxes:
    n0: ["nih-hiv-oi-adult/hiv-mac-maintenance-1"]
    n1: ["nih-hiv-oi-adult/hiv-mac-maintenance-2"]
    n2: ["nih-hiv-oi-adult/hiv-mac-maintenance-3"]
    n3: ["nih-hiv-oi-adult/hiv-mac-maintenance-4"]
    n4: ["nih-hiv-oi-adult/hiv-mac-maintenance-5"]
columns:
  - kind: text
    id: tx
    title: Diagram
    items:
      - { id: body, body: true, title: "Ending maintenance after disseminated MAC" }
  - { kind: evidence, id: ev, title: Recommendations }
links: []
---

```mermaid
flowchart TD
    n0{"Has the patient completed at<br/>least 12 months of MAC<br/>treatment?"}
    n1{"Free of MAC symptoms and signs<br/>with CD4 above 100 cells per<br/>cubic millimetre for at least 6<br/>months on HIV therapy?"}
    n2["Stop maintenance and monitor<br/>HIV control"]
    n3["Restart if fully suppressive<br/>therapy is impossible and CD4<br/>remains below 100"]
    n4["Continue management and<br/>reassess clinical and immune<br/>response"]
    n0 -->|"Yes"| n1
    n0 -->|"No"| n4
    n1 -->|"Yes"| n2
    n1 -->|"No"| n4
    n2 --> n3
```

Independent clinical draft based on US panel recommendations. Check the current guidance with the treating HIV team.
