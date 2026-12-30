---
title: "When ovarian symptoms warrant urgent gynaecology referral"
license: ogl-3.0
diagram:
  summary: "Assess symptoms, examination, ultrasound and CA125 together. A reassuring result on one test cannot cancel a concerning finding."
  topic: Cancer
  status: draft
  drafted: 2026-12-30
  conditions: [{"name": "Ovarian cancer"}]
  specialties: ["General practice", "Gynaecology"]
  systems: ["Reproductive system"]
  stages: ["Diagnosis"]
  patients: ["Adults"]
  boxes:
    n0: ["scot-referral-2025/ovarian-suspicion-referral-1"]
    n1: ["scot-referral-2025/ovarian-suspicion-referral-2"]
    n2: ["scot-referral-2025/ovarian-suspicion-referral-3"]
    n3: ["scot-referral-2025/ovarian-suspicion-referral-4"]
    n4: ["scot-referral-2025/ovarian-suspicion-referral-5"]
    n5: ["scot-referral-2025/ovarian-suspicion-referral-6"]
columns:
  - kind: text
    id: tx
    title: Diagram
    items:
      - { id: body, body: true, title: "When ovarian symptoms warrant urgent gynaecology referral" }
  - { kind: evidence, id: ev, title: Recommendations }
links: []
---

```mermaid
flowchart TD
    n0["Persistent abdominal or pelvic<br/>symptoms raising suspicion of<br/>ovarian cancer"]
    n1{"Unexplained ascites, suspicious<br/>abdominal or pelvic mass, or<br/>significant clinical concern?"}
    n2["Refer urgently to gynaecology<br/>without waiting for outstanding<br/>tests"]
    n3["Examine the abdomen, measure<br/>CA125 and arrange urgent pelvic<br/>ultrasound"]
    n4{"Suspicious scan or CA125 at<br/>least 35 IU per mL?"}
    n5["Review alternative causes and<br/>reassess persistent symptoms"]
    n0 --> n1
    n1 -->|"Yes"| n2
    n1 -->|"No"| n3
    n3 --> n4
    n4 -->|"Yes"| n2
    n4 -->|"No"| n5
```

Adapted from the [Scottish Government referral guidelines](https://www.gov.scot/publications/scottish-referral-guidelines-suspected-cancer-2025/). These are selected Scottish referral criteria. Use local pathways and escalate clinical concern even when individual criteria are absent. Contains public sector information licensed under the [Open Government Licence v3.0](https://www.nationalarchives.gov.uk/doc/open-government-licence/version/3/).
