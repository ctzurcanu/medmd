---
title: "Respiratory referral after chest imaging"
license: ogl-3.0
diagram:
  summary: "Identify findings that warrant immediate referral and follow consolidation to resolution."
  topic: Cancer
  status: draft
  drafted: 2026-12-30
  conditions: [{"name": "Lung cancer"}, {"name": "Pleural cancer"}]
  specialties: ["General practice", "Pulmonology"]
  systems: ["Respiratory system"]
  stages: ["Diagnosis"]
  patients: ["Adults"]
  boxes:
    n0: ["scot-referral-2025/lung-cancer-chest-imaging-1"]
    n1: ["scot-referral-2025/lung-cancer-chest-imaging-2"]
    n2: ["scot-referral-2025/lung-cancer-chest-imaging-3"]
    n3: ["scot-referral-2025/lung-cancer-chest-imaging-4"]
    n4: ["scot-referral-2025/lung-cancer-chest-imaging-5"]
    n5: ["scot-referral-2025/lung-cancer-chest-imaging-6"]
    n6: ["scot-referral-2025/lung-cancer-chest-imaging-7"]
columns:
  - kind: text
    id: tx
    title: Diagram
    items:
      - { id: body, body: true, title: "Respiratory referral after chest imaging" }
  - { kind: evidence, id: ev, title: Recommendations }
links: []
---

```mermaid
flowchart TD
    n0{"Unexplained coughing up of<br/>blood?"}
    n1["Arrange an urgent cancer chest<br/>X-ray and refer urgently to<br/>respiratory services without<br/>waiting for it"]
    n2{"Imaging suspicious for cancer,<br/>such as a unilateral effusion,<br/>pleural mass or slowly<br/>resolving consolidation?"}
    n3["Refer urgently for suspected<br/>lung or pleural cancer"]
    n4{"Consolidation without other<br/>suspicious features?"}
    n5["Repeat imaging in six weeks and<br/>refer urgently if still<br/>abnormal"]
    n6["Reassess persistent symptoms<br/>even after a reassuring film,<br/>especially weight loss with<br/>thrombocytosis"]
    n0 -->|"Yes"| n1
    n0 -->|"No"| n2
    n2 -->|"Yes"| n3
    n2 -->|"No"| n4
    n4 -->|"Yes"| n5
    n4 -->|"No"| n6
```

Adapted from the [Scottish Government referral guidelines](https://www.gov.scot/publications/scottish-referral-guidelines-suspected-cancer-2025/). These are selected Scottish referral criteria. Use local pathways and escalate clinical concern even when individual criteria are absent. Contains public sector information licensed under the [Open Government Licence v3.0](https://www.nationalarchives.gov.uk/doc/open-government-licence/version/3/).
