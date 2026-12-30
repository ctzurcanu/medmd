---
title: "Watching for hepatitis B reactivation after stopping tenofovir"
license: us-government-work
diagram:
  summary: "Monitor prior hepatitis B exposure even when surface antibody is present."
  topic: Infections
  status: draft
  drafted: 2026-12-30
  conditions: [{"name": "HIV infection"}]
  specialties: ["Infectious diseases", "Hepatology"]
  systems: ["Immune system", "Digestive system"]
  stages: ["Follow-up"]
  patients: ["Adults", "Adolescents"]
  boxes:
    n0: ["nih-hiv-adult/hiv-hbv-reactivation-watch-1"]
    n1: ["nih-hiv-adult/hiv-hbv-reactivation-watch-2"]
    n2: ["nih-hiv-adult/hiv-hbv-reactivation-watch-3"]
    n3: ["nih-hiv-adult/hiv-hbv-reactivation-watch-4"]
    n4: ["nih-hiv-adult/hiv-hbv-reactivation-watch-5"]
    n5: ["nih-hiv-adult/hiv-hbv-reactivation-watch-6"]
    n6: ["nih-hiv-adult/hiv-hbv-reactivation-watch-7"]
columns:
  - kind: text
    id: tx
    title: Diagram
    items:
      - { id: body, body: true, title: "Watching for hepatitis B reactivation after stopping tenofovir" }
  - { kind: evidence, id: ev, title: Recommendations }
links: []
---

```mermaid
flowchart TD
    n0["Switching off tenofovir with<br/>positive hepatitis B core<br/>antibody and negative surface<br/>antigen"]
    n1["With isolated core antibody,<br/>some experts first confirm<br/>undetectable HBV DNA"]
    n2["Monitor ALT every 1 to 3 months<br/>for 6 months, then every 6<br/>months"]
    n3{"Has ALT increased?"}
    n4["Check HBV DNA for reactivation"]
    n5["If confirmed or clinically<br/>indicated, promptly start<br/>appropriate hepatitis B therapy"]
    n6["Continue surveillance<br/>regardless of surface antibody<br/>level"]
    n0 --> n1
    n1 --> n2
    n2 --> n3
    n3 -->|"Yes"| n4
    n3 -->|"No"| n6
    n4 --> n5
```

Independent clinical draft based on US panel recommendations. Check the current guidance with the treating HIV team.
