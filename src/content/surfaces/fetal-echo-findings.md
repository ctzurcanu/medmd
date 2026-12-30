---
title: "Fetal findings that prompt echocardiography"
license: cc-by-4.0
diagram:
  summary: "Use structural, functional and genetic findings and the earlier nuchal translucency measurement."
  topic: Pregnancy and newborn
  status: draft
  drafted: 2026-12-30
  conditions: [{"name": "Congenital heart disease"}]
  specialties: ["Obstetrics", "Cardiology"]
  systems: ["Reproductive system", "Cardiovascular system"]
  stages: ["Screening"]
  patients: ["Pregnant women"]
  boxes:
    n0: ["isuog-heart-2023/fetal-echo-findings-1"]
    n1: ["isuog-heart-2023/fetal-echo-findings-2"]
    n2: ["isuog-heart-2023/fetal-echo-findings-3"]
    n3: ["isuog-heart-2023/fetal-echo-findings-4"]
    n4: ["isuog-heart-2023/fetal-echo-findings-5"]
    n5: ["isuog-heart-2023/fetal-echo-findings-6"]
    n6: ["isuog-heart-2023/fetal-echo-findings-7"]
columns:
  - kind: text
    id: tx
    title: Diagram
    items:
      - { id: body, body: true, title: "Fetal findings that prompt echocardiography" }
  - { kind: evidence, id: ev, title: Recommendations }
links: []
---

```mermaid
flowchart TD
    n0["Review anatomy, cardiac<br/>function and genetic findings"]
    n1{"Suspected heart abnormality,<br/>cardiomegaly, hydrops or<br/>associated extracardiac<br/>anomaly?"}
    n2["Refer for fetal<br/>echocardiography"]
    n3{"Genetic abnormality suspected<br/>or confirmed?"}
    n4{"Nuchal translucency at 11 to 14<br/>weeks?"}
    n5["Consider fetal echocardiography"]
    n6["Review rhythm, chorionicity,<br/>family history and maternal<br/>indications separately"]
    n0 --> n1
    n1 -->|"Yes"| n2
    n1 -->|"No"| n3
    n3 -->|"Yes"| n2
    n3 -->|"No"| n4
    n4 -->|"At least 3.5 mm"| n2
    n4 -->|"3.0 to 3.4 mm"| n5
    n4 -->|"Other or unknown"| n6
```

Adapted as a clinical flowchart from Carvalho et al., Ultrasound in Obstetrics & Gynecology 61 (2023), 788–803, [ISUOG Practice Guidelines (updated): fetal cardiac screening](https://doi.org/10.1002/uog.26224), [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/). The selection, wording and layout are MedMD’s.
