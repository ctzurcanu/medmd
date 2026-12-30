---
title: "Checking the fetal MRI acquisition"
license: cc-by-nc-4.0
diagram:
  summary: "Check the minimum sequence set and review coverage after fetal motion."
  topic: Pregnancy and newborn
  status: draft
  drafted: 2026-12-30
  conditions: [{"name": "Suspected fetal anomaly"}]
  specialties: ["Obstetrics", "Radiology"]
  systems: ["Reproductive system"]
  stages: ["Diagnosis"]
  patients: ["Pregnant women"]
  boxes:
    n0: ["isuog-mri-2023/fetal-mri-sequences-1"]
    n1: ["isuog-mri-2023/fetal-mri-sequences-2"]
    n2: ["isuog-mri-2023/fetal-mri-sequences-3"]
    n3: ["isuog-mri-2023/fetal-mri-sequences-4"]
    n4: ["isuog-mri-2023/fetal-mri-sequences-5"]
    n5: ["isuog-mri-2023/fetal-mri-sequences-6"]
columns:
  - kind: text
    id: tx
    title: Diagram
    items:
      - { id: body, body: true, title: "Checking the fetal MRI acquisition" }
  - { kind: evidence, id: ev, title: Recommendations }
links: []
---

```mermaid
flowchart TD
    n0["Adjust field of view for the<br/>fetus and target anatomy"]
    n1["Check T2 coverage of brain and<br/>body in three orthogonal planes"]
    n2["Check T1 and GRE-EPI sequences<br/>in one or two planes,<br/>preferably coronal and sagittal"]
    n3{"Has motion obscured a required<br/>view?"}
    n4["Repeat the affected acquisition<br/>and reassess coverage"]
    n5["Complete image review and<br/>storage"]
    n0 --> n1
    n1 --> n2
    n2 --> n3
    n3 -->|"Yes"| n4
    n3 -->|"No"| n5
    n4 --> n3
```

Adapted as a clinical flowchart from Prayer et al., Ultrasound in Obstetrics & Gynecology 61 (2023), 278–287, [ISUOG Practice Guidelines (updated): performance of fetal magnetic resonance imaging](https://doi.org/10.1002/uog.26129), [CC BY-NC 4.0](https://creativecommons.org/licenses/by-nc/4.0/). The selection, wording and layout are MedMD’s.
