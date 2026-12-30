---
title: "Timing an indicated third-trimester scan"
license: cc-by-4.0
diagram:
  summary: "Choose timing by the clinical aim and distinguish growth screening from a presentation check."
  topic: Pregnancy and newborn
  status: draft
  drafted: 2026-12-30
  conditions: [{"name": "Fetal growth"}]
  specialties: ["Obstetrics"]
  systems: ["Reproductive system"]
  stages: ["Screening"]
  patients: ["Pregnant women"]
  boxes:
    n0: ["isuog-third-2024/third-trimester-scan-timing-1"]
    n1: ["isuog-third-2024/third-trimester-scan-timing-2"]
    n2: ["isuog-third-2024/third-trimester-scan-timing-3"]
    n3: ["isuog-third-2024/third-trimester-scan-timing-4"]
    n4: ["isuog-third-2024/third-trimester-scan-timing-5"]
columns:
  - kind: text
    id: tx
    title: Diagram
    items:
      - { id: body, body: true, title: "Timing an indicated third-trimester scan" }
  - { kind: evidence, id: ev, title: Recommendations }
links: []
---

```mermaid
flowchart TD
    n0["For an indicated scan, review<br/>maternal and fetal risks and<br/>local resources"]
    n1{"What is the main question?"}
    n2["Within the 32 to 36 week<br/>window, detection of small or<br/>large size generally improves<br/>towards 36 weeks"]
    n3["Individualise timing to the<br/>risk and clinical question. Do<br/>not delay indicated<br/>surveillance for screening"]
    n4["Consider ultrasound near or at<br/>delivery to detect unrecognised<br/>breech presentation if<br/>resources allow"]
    n0 --> n1
    n1 -->|"Population growth screening"| n2
    n1 -->|"Individual surveillance"| n3
    n1 -->|"Presentation near delivery"| n4
```

Adapted as a clinical flowchart from Khalil et al., Ultrasound in Obstetrics & Gynecology 63 (2024), 131–147, [ISUOG Practice Guidelines: performance of third-trimester obstetric ultrasound scan](https://doi.org/10.1002/uog.27538), [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/). The selection, wording and layout are MedMD’s.
