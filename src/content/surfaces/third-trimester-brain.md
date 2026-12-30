---
title: "Examining the fetal brain late in pregnancy"
license: cc-by-4.0
diagram:
  summary: "Check visibility, head shape, ventricles and cortical appearance."
  topic: Pregnancy and newborn
  status: draft
  drafted: 2026-12-30
  conditions: [{"name": "Fetal brain abnormalities"}]
  specialties: ["Obstetrics"]
  systems: ["Reproductive system"]
  stages: ["Screening"]
  patients: ["Pregnant women"]
  boxes:
    n0: ["isuog-third-2024/third-trimester-brain-1"]
    n1: ["isuog-third-2024/third-trimester-brain-2"]
    n2: ["isuog-third-2024/third-trimester-brain-3"]
    n3: ["isuog-third-2024/third-trimester-brain-4"]
    n4: ["isuog-third-2024/third-trimester-brain-5"]
    n5: ["isuog-third-2024/third-trimester-brain-6"]
    n6: ["isuog-third-2024/third-trimester-brain-7"]
columns:
  - kind: text
    id: tx
    title: Diagram
    items:
      - { id: body, body: true, title: "Examining the fetal brain late in pregnancy" }
  - { kind: evidence, id: ev, title: Recommendations }
links: []
---

```mermaid
flowchart TD
    n0["Assess head circumference and<br/>shape together"]
    n1{"Marked skull deformation or a<br/>very small head?"}
    n2["Flag concern for further<br/>evaluation, especially if both<br/>findings coexist"]
    n3{"Is the brain adequately seen<br/>through the abdomen?"}
    n4["Consider a transvaginal<br/>approach to complete<br/>visualisation"]
    n5["Check hemispheric symmetry,<br/>ventricular width, tissue<br/>texture and cortical folding<br/>where visible"]
    n6["Document incomplete views or<br/>abnormal fluid spaces, bright<br/>areas or unusual folding for<br/>further evaluation"]
    n0 --> n1
    n1 -->|"Yes"| n2
    n1 -->|"No"| n3
    n2 --> n3
    n3 -->|"Yes"| n5
    n3 -->|"No"| n4
    n4 --> n5
    n5 --> n6
```

Adapted as a clinical flowchart from Khalil et al., Ultrasound in Obstetrics & Gynecology 63 (2024), 131–147, [ISUOG Practice Guidelines: performance of third-trimester obstetric ultrasound scan](https://doi.org/10.1002/uog.27538), [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/). The selection, wording and layout are MedMD’s.
