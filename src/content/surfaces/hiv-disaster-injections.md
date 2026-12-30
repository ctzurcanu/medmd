---
title: "Long-acting HIV medicines during displacement"
license: us-government-work
diagram:
  summary: "Plan for an injection that will fall due while the patient is away from their usual clinic."
  topic: Infections
  status: draft
  drafted: 2026-12-30
  conditions: [{"name": "HIV infection"}]
  specialties: ["Infectious diseases", "Emergency medicine"]
  systems: ["Immune system"]
  stages: ["Treatment"]
  patients: ["Adults", "Adolescents", "Children"]
  boxes:
    n0: ["nih-hiv-disaster/hiv-disaster-injections-1"]
    n1: ["nih-hiv-disaster/hiv-disaster-injections-2"]
    n2: ["nih-hiv-disaster/hiv-disaster-injections-3"]
    n3: ["nih-hiv-disaster/hiv-disaster-injections-4"]
    n4: ["nih-hiv-disaster/hiv-disaster-injections-5"]
    n5: ["nih-hiv-disaster/hiv-disaster-injections-6"]
    n6: ["nih-hiv-disaster/hiv-disaster-injections-7"]
columns:
  - kind: text
    id: tx
    title: Diagram
    items:
      - { id: body, body: true, title: "Long-acting HIV medicines during displacement" }
  - { kind: evidence, id: ev, title: Recommendations }
links: []
---

```mermaid
flowchart TD
    n0["Ask specifically about<br/>injections and infusions<br/>missing from the daily drug<br/>list"]
    n1["Confirm the last administration<br/>and next scheduled dose"]
    n2{"Can the correct dose be<br/>obtained and given on time or<br/>within the following week?"}
    n3["Coordinate administration and<br/>record the date for the<br/>receiving clinic"]
    n4{"Which long-acting treatment<br/>will be missed?"}
    n5["Discuss a complete oral bridge<br/>and the injection restart plan<br/>with the HIV team"]
    n6["Urgently involve an HIV drug<br/>resistance specialist to plan<br/>uninterrupted treatment"]
    n0 --> n1
    n1 --> n2
    n2 -->|"Yes"| n3
    n2 -->|"No"| n4
    n4 -->|"Cabotegravir with rilpivirine"| n5
    n4 -->|"Ibalizumab or lenacapavir"| n6
```

Independent clinical draft based on US panel recommendations. For temporary care during disaster displacement. Check the current guidance with the treating HIV team.
