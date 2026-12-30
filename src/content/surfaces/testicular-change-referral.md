---
title: "Painless testicular changes and persistent inflammation"
license: ogl-3.0
diagram:
  summary: "Identify changes that require a suspected cancer pathway after acute scrotal emergencies have been addressed."
  topic: Cancer
  status: draft
  drafted: 2026-12-30
  conditions: [{"name": "Testicular cancer"}]
  specialties: ["General practice", "Urology"]
  systems: ["Reproductive system"]
  stages: ["Diagnosis"]
  patients: ["Adults"]
  boxes:
    n0: ["scot-referral-2025/testicular-change-referral-1"]
    n1: ["scot-referral-2025/testicular-change-referral-2"]
    n2: ["scot-referral-2025/testicular-change-referral-3"]
    n3: ["scot-referral-2025/testicular-change-referral-4"]
columns:
  - kind: text
    id: tx
    title: Diagram
    items:
      - { id: body, body: true, title: "Painless testicular changes and persistent inflammation" }
  - { kind: evidence, id: ev, title: Recommendations }
links: []
---

```mermaid
flowchart TD
    n0{"Painless enlargement or a<br/>change in the shape or texture<br/>of the testis?"}
    n1["Arrange urgent urology<br/>assessment or urgent ultrasound<br/>first where required locally"]
    n2{"Suspicious ultrasound or<br/>epididymo-orchitis failing to<br/>improve after two weeks of<br/>antibiotics?"}
    n3["Reassess ongoing scrotal<br/>symptoms"]
    n0 -->|"Yes"| n1
    n0 -->|"No"| n2
    n2 -->|"Yes"| n1
    n2 -->|"No"| n3
```

Adapted from the [Scottish Government referral guidelines](https://www.gov.scot/publications/scottish-referral-guidelines-suspected-cancer-2025/). These are selected Scottish referral criteria. Use local pathways and escalate clinical concern even when individual criteria are absent. Contains public sector information licensed under the [Open Government Licence v3.0](https://www.nationalarchives.gov.uk/doc/open-government-licence/version/3/).
