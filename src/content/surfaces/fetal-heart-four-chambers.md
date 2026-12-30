---
title: "Screening the four chambers of the fetal heart"
license: cc-by-4.0
diagram:
  summary: "Assess symmetry, atrial inflow and the offset of the two atrioventricular valves."
  topic: Pregnancy and newborn
  status: draft
  drafted: 2026-12-30
  conditions: [{"name": "Congenital heart disease"}]
  specialties: ["Obstetrics", "Cardiology"]
  systems: ["Reproductive system", "Cardiovascular system"]
  stages: ["Screening"]
  patients: ["Pregnant women"]
  boxes:
    n0: ["isuog-heart-2023/fetal-heart-four-chambers-1"]
    n1: ["isuog-heart-2023/fetal-heart-four-chambers-2"]
    n2: ["isuog-heart-2023/fetal-heart-four-chambers-3"]
    n3: ["isuog-heart-2023/fetal-heart-four-chambers-4"]
    n4: ["isuog-heart-2023/fetal-heart-four-chambers-5"]
    n5: ["isuog-heart-2023/fetal-heart-four-chambers-6"]
    n6: ["isuog-heart-2023/fetal-heart-four-chambers-7"]
    n7: ["isuog-heart-2023/fetal-heart-four-chambers-8"]
columns:
  - kind: text
    id: tx
    title: Diagram
    items:
      - { id: body, body: true, title: "Screening the four chambers of the fetal heart" }
  - { kind: evidence, id: ev, title: Recommendations }
links: []
---

```mermaid
flowchart TD
    n0["Compare atrial and ventricular<br/>sizes in midgestation"]
    n1{"Marked right–left difference?"}
    n2["Arrange further cardiac<br/>assessment for disproportion"]
    n3["Look for a pulmonary vein<br/>entering the left atrium on<br/>grayscale where feasible"]
    n4["Check the central junction and<br/>separate opening of both<br/>atrioventricular valves"]
    n5{"Does the tricuspid valve attach<br/>closer to the apex than the<br/>mitral valve?"}
    n6["Complete septal and outflow<br/>views"]
    n7["Evaluate abnormal valve<br/>alignment for an<br/>atrioventricular septal defect"]
    n0 --> n1
    n1 -->|"Yes"| n2
    n1 -->|"No"| n3
    n2 --> n3
    n3 --> n4
    n4 --> n5
    n5 -->|"Yes"| n6
    n5 -->|"No"| n7
```

Adapted as a clinical flowchart from Carvalho et al., Ultrasound in Obstetrics & Gynecology 61 (2023), 788–803, [ISUOG Practice Guidelines (updated): fetal cardiac screening](https://doi.org/10.1002/uog.26224), [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/). The selection, wording and layout are MedMD’s.
