---
title: "Fetal renal pelvic dilatation in the third trimester"
license: cc-by-4.0
diagram:
  summary: "Assess associated urinary tract changes and recognise increased likelihood of postnatal surgery."
  topic: Pregnancy and newborn
  status: draft
  drafted: 2026-12-30
  conditions: [{"name": "Fetal hydronephrosis"}]
  specialties: ["Obstetrics"]
  systems: ["Reproductive system"]
  stages: ["Diagnosis"]
  patients: ["Pregnant women"]
  boxes:
    n0: ["isuog-third-2024/third-trimester-renal-pelvis-1"]
    n1: ["isuog-third-2024/third-trimester-renal-pelvis-2"]
    n2: ["isuog-third-2024/third-trimester-renal-pelvis-3"]
    n3: ["isuog-third-2024/third-trimester-renal-pelvis-4"]
    n4: ["isuog-third-2024/third-trimester-renal-pelvis-5"]
    n5: ["isuog-third-2024/third-trimester-renal-pelvis-6"]
    n6: ["isuog-third-2024/third-trimester-renal-pelvis-7"]
columns:
  - kind: text
    id: tx
    title: Diagram
    items:
      - { id: body, body: true, title: "Fetal renal pelvic dilatation in the third trimester" }
  - { kind: evidence, id: ev, title: Recommendations }
links: []
---

```mermaid
flowchart TD
    n0["Measure the renal pelvis from<br/>front to back and inspect<br/>calyces and cortical thickness"]
    n1{"Pelvis above 7 mm or other<br/>signs of hydronephrosis?"}
    n2["Inspect ureters and assess<br/>bladder size, wall thickness<br/>and emptying"]
    n3{"Pelvic diameter above 15 mm?"}
    n4["Flag increased likelihood of<br/>postnatal surgery for<br/>counselling"]
    n5["Record the findings and<br/>complete the anatomic survey"]
    n6["Document calyceal and cortical<br/>changes that may predict<br/>persistent dilatation"]
    n0 --> n1
    n1 -->|"Yes"| n2
    n1 -->|"No"| n5
    n2 --> n3
    n3 -->|"Yes"| n4
    n3 -->|"No"| n6
```

Adapted as a clinical flowchart from Khalil et al., Ultrasound in Obstetrics & Gynecology 63 (2024), 131–147, [ISUOG Practice Guidelines: performance of third-trimester obstetric ultrasound scan](https://doi.org/10.1002/uog.27538), [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/). The selection, wording and layout are MedMD’s.
