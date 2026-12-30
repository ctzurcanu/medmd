---
title: "Timing fetal MRI"
license: cc-by-nc-4.0
diagram:
  summary: "Balance the gestational age at which anatomy is visible with the time available for decisions."
  topic: Pregnancy and newborn
  status: draft
  drafted: 2026-12-30
  conditions: [{"name": "Suspected fetal anomaly"}]
  specialties: ["Obstetrics", "Radiology"]
  systems: ["Reproductive system"]
  stages: ["Diagnosis"]
  patients: ["Pregnant women"]
  boxes:
    n0: ["isuog-mri-2023/fetal-mri-timing-1"]
    n1: ["isuog-mri-2023/fetal-mri-timing-2"]
    n2: ["isuog-mri-2023/fetal-mri-timing-3"]
    n3: ["isuog-mri-2023/fetal-mri-timing-4"]
    n4: ["isuog-mri-2023/fetal-mri-timing-5"]
    n5: ["isuog-mri-2023/fetal-mri-timing-6"]
columns:
  - kind: text
    id: tx
    title: Diagram
    items:
      - { id: body, body: true, title: "Timing fetal MRI" }
  - { kind: evidence, id: ev, title: Recommendations }
links: []
---

```mermaid
flowchart TD
    n0["Identify the target organ and<br/>any time-sensitive decisions"]
    n1{"How advanced is the pregnancy?"}
    n2["Expect little additional<br/>information over expert<br/>ultrasound in most cases.<br/>Review timing"]
    n3["Early MRI may help selected<br/>questions. Discuss likely yield<br/>with a specialist"]
    n4["Detailed assessment often<br/>improves at 26 to 32 weeks as<br/>abnormalities evolve"]
    n5["Individualise timing to the<br/>question, decision window and<br/>maternal comfort"]
    n0 --> n1
    n1 -->|"Before 18 weeks"| n2
    n1 -->|"18 to 21 weeks"| n3
    n1 -->|"From 22 weeks"| n4
    n2 --> n5
    n3 --> n5
    n4 --> n5
```

Adapted as a clinical flowchart from Prayer et al., Ultrasound in Obstetrics & Gynecology 61 (2023), 278–287, [ISUOG Practice Guidelines (updated): performance of fetal magnetic resonance imaging](https://doi.org/10.1002/uog.26129), [CC BY-NC 4.0](https://creativecommons.org/licenses/by-nc/4.0/). The selection, wording and layout are MedMD’s.
