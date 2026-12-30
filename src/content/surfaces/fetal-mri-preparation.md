---
title: "Preparing for fetal MRI"
license: cc-by-nc-4.0
diagram:
  summary: "Check contraindications, consent, prior imaging and positioning before scanning."
  topic: Pregnancy and newborn
  status: draft
  drafted: 2026-12-30
  conditions: [{"name": "Suspected fetal anomaly"}]
  specialties: ["Obstetrics", "Radiology"]
  systems: ["Reproductive system"]
  stages: ["Diagnosis"]
  patients: ["Pregnant women"]
  boxes:
    n0: ["isuog-mri-2023/fetal-mri-preparation-1"]
    n1: ["isuog-mri-2023/fetal-mri-preparation-2"]
    n2: ["isuog-mri-2023/fetal-mri-preparation-3"]
    n3: ["isuog-mri-2023/fetal-mri-preparation-4"]
    n4: ["isuog-mri-2023/fetal-mri-preparation-5"]
    n5: ["isuog-mri-2023/fetal-mri-preparation-6"]
columns:
  - kind: text
    id: tx
    title: Diagram
    items:
      - { id: body, body: true, title: "Preparing for fetal MRI" }
  - { kind: evidence, id: ev, title: Recommendations }
links: []
---

```mermaid
flowchart TD
    n0["Review the referral and screen<br/>for absolute MRI<br/>contraindications"]
    n1{"Safety concerns unresolved?"}
    n2["Pause and resolve with the MRI<br/>team before proceeding"]
    n3{"Explain benefits and<br/>limitations. Has informed<br/>consent been given?"}
    n4["Confirm dating and review<br/>relevant clinical and<br/>ultrasound findings"]
    n5["Address claustrophobia and<br/>position comfortably,<br/>considering leftward tilt later<br/>in pregnancy"]
    n0 --> n1
    n1 -->|"Yes"| n2
    n1 -->|"No"| n3
    n3 -->|"Yes"| n4
    n3 -->|"No"| n2
    n4 --> n5
```

Adapted as a clinical flowchart from Prayer et al., Ultrasound in Obstetrics & Gynecology 61 (2023), 278–287, [ISUOG Practice Guidelines (updated): performance of fetal magnetic resonance imaging](https://doi.org/10.1002/uog.26129), [CC BY-NC 4.0](https://creativecommons.org/licenses/by-nc/4.0/). The selection, wording and layout are MedMD’s.
