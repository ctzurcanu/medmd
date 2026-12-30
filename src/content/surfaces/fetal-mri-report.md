---
title: "Reporting and communicating fetal MRI findings"
license: cc-by-nc-4.0
diagram:
  summary: "Distinguish targeted from whole-fetus examinations and flag results that affect care immediately."
  topic: Pregnancy and newborn
  status: draft
  drafted: 2026-12-30
  conditions: [{"name": "Suspected fetal anomaly"}]
  specialties: ["Obstetrics", "Radiology"]
  systems: ["Reproductive system"]
  stages: ["Diagnosis"]
  patients: ["Pregnant women"]
  boxes:
    n0: ["isuog-mri-2023/fetal-mri-report-1"]
    n1: ["isuog-mri-2023/fetal-mri-report-2"]
    n2: ["isuog-mri-2023/fetal-mri-report-3"]
    n3: ["isuog-mri-2023/fetal-mri-report-4"]
    n4: ["isuog-mri-2023/fetal-mri-report-5"]
    n5: ["isuog-mri-2023/fetal-mri-report-6"]
    n6: ["isuog-mri-2023/fetal-mri-report-7"]
columns:
  - kind: text
    id: tx
    title: Diagram
    items:
      - { id: body, body: true, title: "Reporting and communicating fetal MRI findings" }
  - { kind: evidence, id: ev, title: Recommendations }
links: []
---

```mermaid
flowchart TD
    n0{"Will the findings have<br/>immediate consequences for<br/>care?"}
    n1["Contact the referring clinician<br/>promptly"]
    n2["Explain report timing, store<br/>all images and seek a second<br/>reading if available"]
    n3{"Identify the examination scope<br/>in the report"}
    n4["Answer the organ-specific<br/>question and state the limits<br/>of coverage"]
    n5["Use a standard assessment of<br/>the entire fetal anatomy"]
    n6["Provide a structured report for<br/>specialist counselling"]
    n0 -->|"Yes"| n1
    n0 -->|"No"| n2
    n1 --> n2
    n2 --> n3
    n3 -->|"Targeted"| n4
    n3 -->|"Detailed"| n5
    n4 --> n6
    n5 --> n6
```

Adapted as a clinical flowchart from Prayer et al., Ultrasound in Obstetrics & Gynecology 61 (2023), 278–287, [ISUOG Practice Guidelines (updated): performance of fetal magnetic resonance imaging](https://doi.org/10.1002/uog.26129), [CC BY-NC 4.0](https://creativecommons.org/licenses/by-nc/4.0/). The selection, wording and layout are MedMD’s.
