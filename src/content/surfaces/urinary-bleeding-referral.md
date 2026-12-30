---
title: "Visible or dipstick haematuria and suspected urinary cancer"
license: ogl-3.0
diagram:
  summary: "Identify unexplained bleeding patterns that trigger urgent urology referral in Scotland."
  topic: Cancer
  status: draft
  drafted: 2026-12-30
  conditions: [{"name": "Bladder cancer"}, {"name": "Kidney cancer"}]
  specialties: ["General practice", "Urology"]
  systems: ["Urinary system"]
  stages: ["Diagnosis"]
  patients: ["Adults"]
  boxes:
    n0: ["scot-referral-2025/urinary-bleeding-referral-1"]
    n1: ["scot-referral-2025/urinary-bleeding-referral-2"]
    n2: ["scot-referral-2025/urinary-bleeding-referral-3"]
    n3: ["scot-referral-2025/urinary-bleeding-referral-4"]
    n4: ["scot-referral-2025/urinary-bleeding-referral-5"]
    n5: ["scot-referral-2025/urinary-bleeding-referral-6"]
    n6: ["scot-referral-2025/urinary-bleeding-referral-7"]
    n7: ["scot-referral-2025/urinary-bleeding-referral-8"]
columns:
  - kind: text
    id: tx
    title: Diagram
    items:
      - { id: body, body: true, title: "Visible or dipstick haematuria and suspected urinary cancer" }
  - { kind: evidence, id: ev, title: Recommendations }
links: []
---

```mermaid
flowchart TD
    n0{"Is blood visible in the urine?"}
    n1{"Does it persist or recur after<br/>urinary infection treatment?"}
    n2["Refer urgently to urology for<br/>suspected cancer"]
    n3{"Without infection, at least one<br/>episode from age 45 or more<br/>than one below 45?"}
    n4{"Age at least 60 with a negative<br/>culture and persistent blood on<br/>dipsticks two to six weeks<br/>apart?"}
    n5["Check for a urinary tract mass<br/>on imaging and review other<br/>causes of bleeding"]
    n6{"Imaging suggests a mass arising<br/>from the urinary tract?"}
    n7["Reassess according to the<br/>clinical course"]
    n0 -->|"Yes"| n1
    n0 -->|"No"| n4
    n1 -->|"Yes"| n2
    n1 -->|"No"| n3
    n3 -->|"Yes"| n2
    n3 -->|"No"| n5
    n4 -->|"Yes"| n2
    n4 -->|"No"| n5
    n5 --> n6
    n6 -->|"Yes"| n2
    n6 -->|"No"| n7
```

Adapted from the [Scottish Government referral guidelines](https://www.gov.scot/publications/scottish-referral-guidelines-suspected-cancer-2025/). These are selected Scottish referral criteria. Use local pathways and escalate clinical concern even when individual criteria are absent. Contains public sector information licensed under the [Open Government Licence v3.0](https://www.nationalarchives.gov.uk/doc/open-government-licence/version/3/).
