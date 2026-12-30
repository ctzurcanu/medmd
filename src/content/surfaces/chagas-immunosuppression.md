---
title: "Chagas disease during immunosuppression"
license: cc-by-nc-sa-3.0-igo
diagram:
  summary: "Distinguish a first infection from reactivation of prior Chagas disease and plan specialist follow-up."
  topic: Infections
  status: draft
  drafted: 2026-12-30
  conditions: [{"name": "Chagas disease"}]
  specialties: ["Infectious diseases"]
  systems: ["Immune system"]
  stages: ["Diagnosis", "Follow-up"]
  patients: ["Adults", "Children"]
  boxes:
    n0: ["paho-chagas-2021/phase"]
    n1: ["paho-chagas-2021/phase"]
    n2: ["paho-chagas-2021/phase"]
    n3: ["paho-chagas-2021/care"]
columns:
  - kind: text
    id: tx
    title: Diagram
    items:
      - { id: body, body: true, title: "Chagas disease during immunosuppression" }
  - { kind: evidence, id: ev, title: Recommendations }
links: []
---

```mermaid
flowchart TD
    n0{"Which history fits the current<br/>concern?"}
    n1["Consider severe acute illness<br/>including cardiac or<br/>neurological involvement"]
    n2["Consider reactivation even<br/>without prominent symptoms"]
    n3["Arrange urgent specialist<br/>treatment assessment and<br/>continuing review of both<br/>conditions"]
    n0 -->|"New infection"| n1
    n0 -->|"Known chronic infection"| n2
    n1 --> n3
    n2 --> n3
```

Adapted in English from the Pan American Health Organization’s 2021 publication on Chagas disease and immunosuppression, OPS/CDE/VT/21-0008.
