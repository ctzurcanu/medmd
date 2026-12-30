---
title: "Planning fetal body MRI planes"
license: cc-by-nc-4.0
diagram:
  summary: "Use fetal landmarks to adapt the slice orientation to the region under study."
  topic: Pregnancy and newborn
  status: draft
  drafted: 2026-12-30
  conditions: [{"name": "Suspected fetal anomaly"}]
  specialties: ["Obstetrics", "Radiology"]
  systems: ["Reproductive system"]
  stages: ["Diagnosis"]
  patients: ["Pregnant women"]
  boxes:
    n0: ["isuog-mri-2023/fetal-mri-body-planes-1"]
    n1: ["isuog-mri-2023/fetal-mri-body-planes-2"]
    n2: ["isuog-mri-2023/fetal-mri-body-planes-3"]
    n3: ["isuog-mri-2023/fetal-mri-body-planes-4"]
    n4: ["isuog-mri-2023/fetal-mri-body-planes-5"]
    n5: ["isuog-mri-2023/fetal-mri-body-planes-6"]
columns:
  - kind: text
    id: tx
    title: Diagram
    items:
      - { id: body, body: true, title: "Planning fetal body MRI planes" }
  - { kind: evidence, id: ev, title: Recommendations }
links: []
---

```mermaid
flowchart TD
    n0["Review fetal posture and the<br/>local course of the spine"]
    n1{"Which plane is needed?"}
    n2["Align the central slice through<br/>the thoracic spine and cord<br/>insertion"]
    n3["Align with the thoracic spine<br/>and anterior abdominal wall"]
    n4["Orient across the local spinal<br/>axis"]
    n5["For lung volume measurement use<br/>slices perpendicular to the<br/>thoracic spine"]
    n0 --> n1
    n1 -->|"Sagittal"| n2
    n1 -->|"Coronal"| n3
    n1 -->|"Axial"| n4
    n4 --> n5
```

Adapted as a clinical flowchart from Prayer et al., Ultrasound in Obstetrics & Gynecology 61 (2023), 278–287, [ISUOG Practice Guidelines (updated): performance of fetal magnetic resonance imaging](https://doi.org/10.1002/uog.26129), [CC BY-NC 4.0](https://creativecommons.org/licenses/by-nc/4.0/). The selection, wording and layout are MedMD’s.
