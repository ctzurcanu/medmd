---
title: "Placenta previa after uterine surgery"
license: cc-by-4.0
diagram:
  summary: "Recognise accreta risk even after reassuring ultrasound and decide when MRI may help."
  topic: Pregnancy and newborn
  status: draft
  drafted: 2026-12-30
  conditions: [{"name": "Placenta previa"}, {"name": "Placenta accreta spectrum"}]
  specialties: ["Obstetrics"]
  systems: ["Reproductive system"]
  stages: ["Diagnosis", "Follow-up"]
  patients: ["Pregnant women"]
  boxes:
    n0: ["isuog-third-2024/placenta-accreta-imaging-1"]
    n1: ["isuog-third-2024/placenta-accreta-imaging-2"]
    n2: ["isuog-third-2024/placenta-accreta-imaging-3"]
    n3: ["isuog-third-2024/placenta-accreta-imaging-4"]
    n4: ["isuog-third-2024/placenta-accreta-imaging-5"]
    n5: ["isuog-third-2024/placenta-accreta-imaging-6"]
    n6: ["isuog-third-2024/placenta-accreta-imaging-7"]
columns:
  - kind: text
    id: tx
    title: Diagram
    items:
      - { id: body, body: true, title: "Placenta previa after uterine surgery" }
  - { kind: evidence, id: ev, title: Recommendations }
links: []
---

```mermaid
flowchart TD
    n0["Placenta previa with previous<br/>cesarean birth or uterine<br/>surgery"]
    n1["Arrange detailed ultrasound for<br/>placenta accreta spectrum"]
    n2["Plan care in a centre with<br/>surgical expertise in accreta<br/>even if the scan is reassuring"]
    n3{"Uncertain ultrasound, severe<br/>disease or suspected<br/>parametrial invasion?"}
    n4{"Posterior previa with a scar or<br/>implantation at a prior<br/>myomectomy site?"}
    n5["Consider MRI to clarify the<br/>location and extent of<br/>involvement"]
    n6["Assess separate indications for<br/>serial growth scans. Previa or<br/>accreta alone does not require<br/>them"]
    n0 --> n1
    n1 --> n2
    n2 --> n3
    n3 -->|"Yes"| n5
    n3 -->|"No"| n4
    n4 -->|"Yes"| n5
    n4 -->|"No"| n6
    n5 --> n6
```

Adapted as a clinical flowchart from Khalil et al., Ultrasound in Obstetrics & Gynecology 63 (2024), 131–147, [ISUOG Practice Guidelines: performance of third-trimester obstetric ultrasound scan](https://doi.org/10.1002/uog.27538), [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/). The selection, wording and layout are MedMD’s.
