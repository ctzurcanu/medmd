---
title: "Discharge assessment after paediatric procedural sedation in Korea"
license: cc-by-nc-4.0
diagram:
  summary: "Check recovery time, the modified Aldrete score and discharge education under the Korean guidance."
  topic: Emergencies and surgery
  status: draft
  drafted: 2026-12-30
  conditions: [{"name": "Procedural sedation"}]
  specialties: ["Anaesthesiology", "Paediatrics"]
  systems: ["Whole body"]
  stages: ["Follow-up"]
  patients: ["Children", "Adolescents"]
  boxes:
    n0: ["korea-sedation-2026/child-sedation-recovery-1"]
    n1: ["korea-sedation-2026/child-sedation-recovery-2"]
    n2: ["korea-sedation-2026/child-sedation-recovery-3"]
    n3: ["korea-sedation-2026/child-sedation-recovery-4"]
    n4: ["korea-sedation-2026/child-sedation-recovery-5"]
    n5: ["korea-sedation-2026/child-sedation-recovery-6"]
    n6: ["korea-sedation-2026/child-sedation-recovery-7"]
columns:
  - kind: text
    id: tx
    title: Diagram
    items:
      - { id: body, body: true, title: "Discharge assessment after paediatric procedural sedation in Korea" }
  - { kind: evidence, id: ev, title: Recommendations }
links: []
---

```mermaid
flowchart TD
    n0["Child recovering from<br/>procedural sedation. Continue<br/>monitoring"]
    n1{"At least 30 minutes since<br/>recovery began?"}
    n2{"Modified Aldrete score at least<br/>9?"}
    n3["Continue monitored recovery and<br/>reassess"]
    n4["Responsible physician assesses<br/>suitability for discharge"]
    n5{"Respiration, circulation and<br/>oxygen saturation each score at<br/>least 2?"}
    n6["If discharge is authorised,<br/>give verbal and written<br/>guidance on complications,<br/>warning signs, emergency<br/>action, precautions and<br/>follow-up contacts"]
    n0 --> n1
    n1 -->|"Yes"| n2
    n1 -->|"No"| n3
    n2 -->|"Yes"| n4
    n2 -->|"No"| n5
    n4 --> n6
    n5 -->|"Yes, physician discretion"| n4
    n5 -->|"No"| n3
```

Independent adaptation of selected text from [Lee et al. (2026)](https://doi.org/10.17085/apm.26630) under [CC BY-NC 4.0](https://creativecommons.org/licenses/by-nc/4.0/). Decisions are condensed and reworded for this diagram.
