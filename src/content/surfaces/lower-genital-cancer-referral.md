---
title: "Suspicious cervical, vaginal or vulval findings"
license: ogl-3.0
diagram:
  summary: "Recognise examination findings that warrant direct assessment for malignancy."
  topic: Cancer
  status: draft
  drafted: 2026-12-30
  conditions: [{"name": "Cervical cancer"}, {"name": "Vaginal cancer"}, {"name": "Vulval cancer"}]
  specialties: ["General practice", "Gynaecology"]
  systems: ["Reproductive system"]
  stages: ["Diagnosis"]
  patients: ["Adults"]
  boxes:
    n0: ["scot-referral-2025/lower-genital-cancer-referral-1"]
    n1: ["scot-referral-2025/lower-genital-cancer-referral-2"]
    n2: ["scot-referral-2025/lower-genital-cancer-referral-3"]
    n3: ["scot-referral-2025/lower-genital-cancer-referral-4"]
columns:
  - kind: text
    id: tx
    title: Diagram
    items:
      - { id: body, body: true, title: "Suspicious cervical, vaginal or vulval findings" }
  - { kind: evidence, id: ev, title: Recommendations }
links: []
---

```mermaid
flowchart TD
    n0{"Unexplained vulval lump,<br/>bleeding or ulceration, or a<br/>suspicious vaginal abnormality?"}
    n1["Refer urgently to gynaecology<br/>for suspected cancer"]
    n2{"Abnormal cervical examination<br/>with discharge, postcoital or<br/>postmenopausal bleeding,<br/>persistent intermenstrual<br/>bleeding or pelvic pain?"}
    n3["Assess other causes of symptoms<br/>and escalate persistent concern"]
    n0 -->|"Yes"| n1
    n0 -->|"No"| n2
    n2 -->|"Yes"| n1
    n2 -->|"No"| n3
```

Adapted from the [Scottish Government referral guidelines](https://www.gov.scot/publications/scottish-referral-guidelines-suspected-cancer-2025/). These are selected Scottish referral criteria. Use local pathways and escalate clinical concern even when individual criteria are absent. Contains public sector information licensed under the [Open Government Licence v3.0](https://www.nationalarchives.gov.uk/doc/open-government-licence/version/3/).
