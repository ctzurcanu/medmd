---
title: "Restoring oral HIV treatment after displacement"
license: us-government-work
diagram:
  summary: "Recover the prescription and protect hepatitis B coverage when supplies are disrupted."
  topic: Infections
  status: draft
  drafted: 2026-12-30
  conditions: [{"name": "HIV infection"}]
  specialties: ["Infectious diseases", "Emergency medicine"]
  systems: ["Immune system"]
  stages: ["Treatment"]
  patients: ["Adults", "Adolescents", "Children"]
  boxes:
    n0: ["nih-hiv-disaster/hiv-disaster-oral-1"]
    n1: ["nih-hiv-disaster/hiv-disaster-oral-2"]
    n2: ["nih-hiv-disaster/hiv-disaster-oral-3"]
    n3: ["nih-hiv-disaster/hiv-disaster-oral-4"]
    n4: ["nih-hiv-disaster/hiv-disaster-oral-5"]
    n5: ["nih-hiv-disaster/hiv-disaster-oral-6"]
    n6: ["nih-hiv-disaster/hiv-disaster-oral-7"]
    n7: ["nih-hiv-disaster/hiv-disaster-oral-8"]
    n8: ["nih-hiv-disaster/hiv-disaster-oral-9"]
columns:
  - kind: text
    id: tx
    title: Diagram
    items:
      - { id: body, body: true, title: "Restoring oral HIV treatment after displacement" }
  - { kind: evidence, id: ev, title: Recommendations }
links: []
---

```mermaid
flowchart TD
    n0["Treat urgent illness and<br/>contact the usual HIV team and<br/>dispensing pharmacy"]
    n1{"Are all medicines and doses<br/>known?"}
    n2["Use pill images and pharmacy<br/>records to confirm the complete<br/>regimen with an HIV specialist"]
    n3{"Was treatment effective and<br/>well tolerated?"}
    n4["Check interactions and retain<br/>hepatitis B therapy in people<br/>with chronic hepatitis B"]
    n5{"Is the usual regimen available?"}
    n6["Continue or promptly resume it<br/>without waiting for routine<br/>safety tests, CD4 or viral load<br/>results"]
    n7["Seek urgent specialist advice<br/>on a safe complete regimen"]
    n8["Check the panel’s temporary<br/>substitutions with a pharmacist<br/>or HIV expert and minimise any<br/>interruption"]
    n0 --> n1
    n1 -->|"Yes"| n3
    n1 -->|"No"| n2
    n2 --> n3
    n3 -->|"Yes"| n4
    n3 -->|"No or unclear"| n7
    n4 --> n5
    n5 -->|"Yes"| n6
    n5 -->|"No"| n8
```

Independent clinical draft based on US panel recommendations. For temporary care during disaster displacement. Check the current guidance with the treating HIV team.
