---
title: "When to request fetal MRI"
license: cc-by-nc-4.0
diagram:
  summary: "Decide whether MRI can answer a question left open by expert ultrasound."
  topic: Pregnancy and newborn
  status: draft
  drafted: 2026-12-30
  conditions: [{"name": "Suspected fetal anomaly"}]
  specialties: ["Obstetrics", "Radiology"]
  systems: ["Reproductive system"]
  stages: ["Diagnosis"]
  patients: ["Pregnant women"]
  boxes:
    n0: ["isuog-mri-2023/fetal-mri-referral-1"]
    n1: ["isuog-mri-2023/fetal-mri-referral-2"]
    n2: ["isuog-mri-2023/fetal-mri-referral-3"]
    n3: ["isuog-mri-2023/fetal-mri-referral-4"]
    n4: ["isuog-mri-2023/fetal-mri-referral-5"]
    n5: ["isuog-mri-2023/fetal-mri-referral-6"]
columns:
  - kind: text
    id: tx
    title: Diagram
    items:
      - { id: body, body: true, title: "When to request fetal MRI" }
  - { kind: evidence, id: ev, title: Recommendations }
links: []
---

```mermaid
flowchart TD
    n0["Review expert ultrasound<br/>findings"]
    n1{"Is a suspected abnormality<br/>unconfirmed or incompletely<br/>characterised?"}
    n2["Define what further information<br/>could influence counselling or<br/>management"]
    n3{"Could MRI resolve that specific<br/>question?"}
    n4["Discuss feasibility with an<br/>experienced fetal MRI team.<br/>Send the question, ultrasound<br/>report and images"]
    n5["Review the indication before<br/>adding MRI to the assessment"]
    n0 --> n1
    n1 -->|"Yes"| n2
    n1 -->|"No"| n5
    n2 --> n3
    n3 -->|"Yes"| n4
    n3 -->|"Unlikely"| n5
```

Adapted as a clinical flowchart from Prayer et al., Ultrasound in Obstetrics & Gynecology 61 (2023), 278–287, [ISUOG Practice Guidelines (updated): performance of fetal magnetic resonance imaging](https://doi.org/10.1002/uog.26129), [CC BY-NC 4.0](https://creativecommons.org/licenses/by-nc/4.0/). The selection, wording and layout are MedMD’s.
