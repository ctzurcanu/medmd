---
title: "Abnormal bleeding and suspected endometrial cancer"
license: ogl-3.0
diagram:
  summary: "Assess postmenopausal bleeding alongside hormone therapy, tamoxifen exposure and ultrasound findings."
  topic: Cancer
  status: draft
  drafted: 2026-12-30
  conditions: [{"name": "Endometrial cancer"}]
  specialties: ["General practice", "Gynaecology"]
  systems: ["Reproductive system"]
  stages: ["Diagnosis"]
  patients: ["Adults"]
  boxes:
    n0: ["scot-referral-2025/endometrial-bleeding-referral-1"]
    n1: ["scot-referral-2025/endometrial-bleeding-referral-2"]
    n2: ["scot-referral-2025/endometrial-bleeding-referral-3"]
    n3: ["scot-referral-2025/endometrial-bleeding-referral-4"]
    n4: ["scot-referral-2025/endometrial-bleeding-referral-5"]
    n5: ["scot-referral-2025/endometrial-bleeding-referral-6"]
    n6: ["scot-referral-2025/endometrial-bleeding-referral-7"]
columns:
  - kind: text
    id: tx
    title: Diagram
    items:
      - { id: body, body: true, title: "Abnormal bleeding and suspected endometrial cancer" }
  - { kind: evidence, id: ev, title: Recommendations }
links: []
---

```mermaid
flowchart TD
    n0["Abnormal vaginal bleeding with<br/>an intact uterus"]
    n1{"Current or past tamoxifen use<br/>or ultrasound suggesting<br/>endometrial cancer?"}
    n2["Make an urgent suspected cancer<br/>referral to gynaecology"]
    n3{"Postmenopausal bleeding?"}
    n4{"No hormone replacement therapy,<br/>or taking it with endometrial<br/>cancer risk factors?"}
    n5["For bleeding persisting despite<br/>medical treatment consider<br/>urgent gynaecology review or<br/>pelvic ultrasound"]
    n6["Follow the bleeding assessment<br/>pathway for hormone replacement<br/>therapy"]
    n0 --> n1
    n1 -->|"Yes"| n2
    n1 -->|"No"| n3
    n3 -->|"Yes"| n4
    n3 -->|"No"| n5
    n4 -->|"Yes"| n2
    n4 -->|"No"| n6
```

Adapted from the [Scottish Government referral guidelines](https://www.gov.scot/publications/scottish-referral-guidelines-suspected-cancer-2025/). These are selected Scottish referral criteria. Use local pathways and escalate clinical concern even when individual criteria are absent. Contains public sector information licensed under the [Open Government Licence v3.0](https://www.nationalarchives.gov.uk/doc/open-government-licence/version/3/).
