---
title: "Small measurements late in pregnancy"
license: cc-by-4.0
diagram:
  summary: "Interpret abdominal circumference and estimated weight in a structurally normal fetus."
  topic: Pregnancy and newborn
  status: draft
  drafted: 2026-12-30
  conditions: [{"name": "Small for gestational age"}, {"name": "Fetal growth restriction"}]
  specialties: ["Obstetrics"]
  systems: ["Reproductive system"]
  stages: ["Screening"]
  patients: ["Pregnant women"]
  boxes:
    n0: ["isuog-third-2024/third-trimester-small-fetus-1"]
    n1: ["isuog-third-2024/third-trimester-small-fetus-2"]
    n2: ["isuog-third-2024/third-trimester-small-fetus-3"]
    n3: ["isuog-third-2024/third-trimester-small-fetus-4"]
    n4: ["isuog-third-2024/third-trimester-small-fetus-5"]
    n5: ["isuog-third-2024/third-trimester-small-fetus-6"]
    n6: ["isuog-third-2024/third-trimester-small-fetus-7"]
    n7: ["isuog-third-2024/third-trimester-small-fetus-8"]
columns:
  - kind: text
    id: tx
    title: Diagram
    items:
      - { id: body, body: true, title: "Small measurements late in pregnancy" }
  - { kind: evidence, id: ev, title: Recommendations }
links: []
---

```mermaid
flowchart TD
    n0["Plot abdominal circumference<br/>and estimated fetal weight<br/>against gestational age"]
    n1{"Either measurement below the<br/>third centile?"}
    n2["Very small size meets a late<br/>growth restriction criterion.<br/>Arrange further assessment"]
    n3{"Either measurement below the<br/>tenth centile?"}
    n4["Small for gestational age.<br/>Check growth trajectory and<br/>Doppler findings"]
    n5{"Decelerating growth or Doppler<br/>evidence of hypoxia?"}
    n6["Size screen alone does not<br/>establish fetal wellbeing.<br/>Review other indications"]
    n7["Small size alone in this range<br/>does not establish growth<br/>restriction"]
    n0 --> n1
    n1 -->|"Yes"| n2
    n1 -->|"No"| n3
    n3 -->|"Yes"| n4
    n3 -->|"No"| n6
    n4 --> n5
    n5 -->|"Yes"| n2
    n5 -->|"No"| n7
```

Adapted as a clinical flowchart from Khalil et al., Ultrasound in Obstetrics & Gynecology 63 (2024), 131–147, [ISUOG Practice Guidelines: performance of third-trimester obstetric ultrasound scan](https://doi.org/10.1002/uog.27538), [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/). The selection, wording and layout are MedMD’s.
