---
title: "Myeloma findings that change referral urgency"
license: ogl-3.0
diagram:
  summary: "Check for acute organ damage when tests suggest myeloma."
  topic: Cancer
  status: draft
  drafted: 2026-12-30
  conditions: [{"name": "Multiple myeloma"}]
  specialties: ["General practice", "Haematology"]
  systems: ["Blood"]
  stages: ["Diagnosis"]
  patients: ["Adults"]
  boxes:
    n0: ["scot-referral-2025/myeloma-referral-urgency-1"]
    n1: ["scot-referral-2025/myeloma-referral-urgency-2"]
    n2: ["scot-referral-2025/myeloma-referral-urgency-3"]
    n3: ["scot-referral-2025/myeloma-referral-urgency-4"]
    n4: ["scot-referral-2025/myeloma-referral-urgency-5"]
    n5: ["scot-referral-2025/myeloma-referral-urgency-6"]
columns:
  - kind: text
    id: tx
    title: Diagram
    items:
      - { id: body, body: true, title: "Myeloma findings that change referral urgency" }
  - { kind: evidence, id: ev, title: Recommendations }
links: []
---

```mermaid
flowchart TD
    n0["Laboratory results or imaging<br/>suggest myeloma"]
    n1{"Possible malignant spinal cord<br/>compression or acute kidney<br/>injury?"}
    n2["Arrange emergency assessment<br/>today"]
    n3{"Abnormal paraprotein, serum<br/>free light chains or urinary<br/>Bence Jones protein with high<br/>calcium, renal impairment,<br/>anaemia or bone pain?"}
    n4["Refer urgently to haematology<br/>for suspected myeloma"]
    n5["Use local pathways for abnormal<br/>tests and reassess evolving<br/>symptoms"]
    n0 --> n1
    n1 -->|"Yes"| n2
    n1 -->|"No"| n3
    n3 -->|"Yes"| n4
    n3 -->|"No"| n5
```

Adapted from the [Scottish Government referral guidelines](https://www.gov.scot/publications/scottish-referral-guidelines-suspected-cancer-2025/). These are selected Scottish referral criteria. Use local pathways and escalate clinical concern even when individual criteria are absent. Contains public sector information licensed under the [Open Government Licence v3.0](https://www.nationalarchives.gov.uk/doc/open-government-licence/version/3/).
