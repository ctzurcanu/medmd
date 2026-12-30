---
title: "Fetal heart position and laterality"
license: cc-by-4.0
diagram:
  summary: "Establish fetal left and right before interpreting heart position and axis."
  topic: Pregnancy and newborn
  status: draft
  drafted: 2026-12-30
  conditions: [{"name": "Congenital heart disease"}]
  specialties: ["Obstetrics", "Cardiology"]
  systems: ["Reproductive system", "Cardiovascular system"]
  stages: ["Screening"]
  patients: ["Pregnant women"]
  boxes:
    n0: ["isuog-heart-2023/fetal-heart-orientation-1"]
    n1: ["isuog-heart-2023/fetal-heart-orientation-2"]
    n2: ["isuog-heart-2023/fetal-heart-orientation-3"]
    n3: ["isuog-heart-2023/fetal-heart-orientation-4"]
    n4: ["isuog-heart-2023/fetal-heart-orientation-5"]
columns:
  - kind: text
    id: tx
    title: Diagram
    items:
      - { id: body, body: true, title: "Fetal heart position and laterality" }
  - { kind: evidence, id: ev, title: Recommendations }
links: []
---

```mermaid
flowchart TD
    n0["Establish fetal orientation and<br/>identify the fetal left side"]
    n1["In the upper abdomen check for<br/>stomach and descending aorta on<br/>the left and inferior vena cava<br/>on the right"]
    n2{"Is the heart mainly on the left<br/>with its axis pointing left<br/>about 45 degrees, plus or minus<br/>20 degrees?"}
    n3["Confirm agreement with<br/>abdominal laterality and<br/>proceed to chamber assessment"]
    n4["Recheck orientation and<br/>evaluate abnormal position or<br/>axis. Refer suspected<br/>abnormalities for fetal<br/>echocardiography"]
    n0 --> n1
    n1 --> n2
    n2 -->|"Yes"| n3
    n2 -->|"No"| n4
```

Adapted as a clinical flowchart from Carvalho et al., Ultrasound in Obstetrics & Gynecology 61 (2023), 788–803, [ISUOG Practice Guidelines (updated): fetal cardiac screening](https://doi.org/10.1002/uog.26224), [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/). The selection, wording and layout are MedMD’s.
