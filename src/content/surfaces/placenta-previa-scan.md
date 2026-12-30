---
title: "When to reassess placental location"
license: cc-by-4.0
diagram:
  summary: "Use prior findings and uterine surgery to plan follow-up and select the ultrasound approach."
  topic: Pregnancy and newborn
  status: draft
  drafted: 2026-12-30
  conditions: [{"name": "Placenta previa"}]
  specialties: ["Obstetrics"]
  systems: ["Reproductive system"]
  stages: ["Diagnosis", "Follow-up"]
  patients: ["Pregnant women"]
  boxes:
    n0: ["isuog-third-2024/placenta-previa-scan-1"]
    n1: ["isuog-third-2024/placenta-previa-scan-2"]
    n2: ["isuog-third-2024/placenta-previa-scan-3"]
    n3: ["isuog-third-2024/placenta-previa-scan-4"]
    n4: ["isuog-third-2024/placenta-previa-scan-5"]
    n5: ["isuog-third-2024/placenta-previa-scan-6"]
    n6: ["isuog-third-2024/placenta-previa-scan-7"]
    n7: ["isuog-third-2024/placenta-previa-scan-8"]
    n8: ["isuog-third-2024/placenta-previa-scan-9"]
columns:
  - kind: text
    id: tx
    title: Diagram
    items:
      - { id: body, body: true, title: "When to reassess placental location" }
  - { kind: evidence, id: ev, title: Recommendations }
links: []
---

```mermaid
flowchart TD
    n0["Check placental location on<br/>third-trimester ultrasound"]
    n1{"Follow-up for suspected previa<br/>or uterine scarring?"}
    n2{"Major previa or a uterine scar?"}
    n3["Offer reassessment around 28<br/>weeks"]
    n4["Consider reassessment later in<br/>the third trimester"]
    n5{"Posterior previa suspected?"}
    n6["Document placental location"]
    n7["Prefer transvaginal imaging"]
    n8["Record the placental edge<br/>relative to the internal<br/>cervical opening and assess<br/>accreta risk"]
    n0 --> n1
    n1 -->|"Yes"| n2
    n1 -->|"No"| n6
    n2 -->|"Yes"| n3
    n2 -->|"Minor previa only"| n4
    n3 --> n5
    n4 --> n5
    n5 -->|"Yes"| n7
    n5 -->|"No"| n8
    n7 --> n8
```

Adapted as a clinical flowchart from Khalil et al., Ultrasound in Obstetrics & Gynecology 63 (2024), 131–147, [ISUOG Practice Guidelines: performance of third-trimester obstetric ultrasound scan](https://doi.org/10.1002/uog.27538), [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/). The selection, wording and layout are MedMD’s.
