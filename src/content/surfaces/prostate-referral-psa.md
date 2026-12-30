---
title: "Prostate referral after examination or a raised PSA in Scotland"
license: ogl-3.0
diagram:
  summary: "Separate a suspicious examination from an isolated PSA rise that might reflect urinary infection."
  topic: Cancer
  status: draft
  drafted: 2026-12-30
  conditions: [{"name": "Prostate cancer"}]
  specialties: ["General practice", "Urology"]
  systems: ["Reproductive system"]
  stages: ["Diagnosis"]
  patients: ["Adults"]
  boxes:
    n0: ["scot-referral-2025/prostate-referral-psa-1"]
    n1: ["scot-referral-2025/prostate-referral-psa-2"]
    n2: ["scot-referral-2025/prostate-referral-psa-3"]
    n3: ["scot-referral-2025/prostate-referral-psa-4"]
    n4: ["scot-referral-2025/prostate-referral-psa-5"]
    n5: ["scot-referral-2025/prostate-referral-psa-6"]
    n6: ["scot-referral-2025/prostate-referral-psa-7"]
columns:
  - kind: text
    id: tx
    title: Diagram
    items:
      - { id: body, body: true, title: "Prostate referral after examination or a raised PSA in Scotland" }
  - { kind: evidence, id: ev, title: Recommendations }
links: []
---

```mermaid
flowchart TD
    n0{"Hard or irregular prostate<br/>suspicious for cancer?"}
    n1["Refer urgently to urology and<br/>request urgent PSA in parallel"]
    n2{"Is urinary infection suspected<br/>or recently treated?"}
    n3["Repeat PSA six weeks after<br/>completing infection treatment"]
    n4{"PSA at least 3 ng/mL below age<br/>70, 5 at 70 to 79, or 20 from<br/>age 80?"}
    n5["Refer urgently to urology for<br/>suspected cancer"]
    n6["Consider urgent assessment for<br/>fit men aged 80 to 85 with PSA<br/>10 to below 20 and no multiple<br/>comorbidities. Otherwise review<br/>clinically"]
    n0 -->|"Yes"| n1
    n0 -->|"No"| n2
    n2 -->|"Yes"| n3
    n2 -->|"No"| n4
    n3 --> n4
    n4 -->|"Yes"| n5
    n4 -->|"No"| n6
```

Adapted from the [Scottish Government referral guidelines](https://www.gov.scot/publications/scottish-referral-guidelines-suspected-cancer-2025/). These are selected Scottish referral criteria. Use local pathways and escalate clinical concern even when individual criteria are absent. Contains public sector information licensed under the [Open Government Licence v3.0](https://www.nationalarchives.gov.uk/doc/open-government-licence/version/3/).
