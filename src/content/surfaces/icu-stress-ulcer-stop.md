---
title: "Reassessing acid suppression during ICU recovery"
license: cc-by-4.0
diagram:
  summary: "Check the original indication before continuing prophylaxis that began before or during intensive care."
  topic: Emergencies and surgery
  status: draft
  drafted: 2026-12-30
  conditions: [{"name": "Stress ulcer"}]
  specialties: ["Intensive care", "Gastroenterology"]
  systems: ["Digestive system"]
  stages: ["Follow-up"]
  patients: ["Adults"]
  boxes:
    n0: ["icu-stress-ulcer-prevention/icu-stress-ulcer-stop-1"]
    n1: ["icu-stress-ulcer-prevention/icu-stress-ulcer-stop-2"]
    n2: ["icu-stress-ulcer-prevention/icu-stress-ulcer-stop-3"]
    n3: ["icu-stress-ulcer-prevention/icu-stress-ulcer-stop-4"]
    n4: ["icu-stress-ulcer-prevention/icu-stress-ulcer-stop-5"]
    n5: ["icu-stress-ulcer-prevention/icu-stress-ulcer-stop-6"]
columns:
  - kind: text
    id: tx
    title: Diagram
    items:
      - { id: body, body: true, title: "Reassessing acid suppression during ICU recovery" }
  - { kind: evidence, id: ev, title: Recommendations }
links: []
---

```mermaid
flowchart TD
    n0["Adult receiving stress ulcer<br/>prophylaxis"]
    n1{"Is there another active<br/>indication for acid<br/>suppression?"}
    n2["Manage that indication<br/>independently of prophylaxis"]
    n3{"Have upper gastrointestinal<br/>bleeding risk factors resolved<br/>or are they absent?"}
    n4["Consider stopping prophylaxis<br/>even if it predates ICU<br/>admission"]
    n5["Review the remaining risks and<br/>reassess the indication as the<br/>patient recovers"]
    n0 --> n1
    n1 -->|"Yes"| n2
    n1 -->|"No"| n3
    n3 -->|"Yes"| n4
    n3 -->|"No"| n5
```

Independent adaptation of selected text from [Amer et al. (2026)](https://doi.org/10.1111/aas.70201) under [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/). Decisions are condensed and reworded for this diagram.
