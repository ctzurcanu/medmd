---
title: "Tracing the fetal outflow tracts"
license: cc-by-4.0
diagram:
  summary: "Confirm each arterial origin, branching pattern and crossover."
  topic: Pregnancy and newborn
  status: draft
  drafted: 2026-12-30
  conditions: [{"name": "Congenital heart disease"}]
  specialties: ["Obstetrics", "Cardiology"]
  systems: ["Reproductive system", "Cardiovascular system"]
  stages: ["Screening"]
  patients: ["Pregnant women"]
  boxes:
    n0: ["isuog-heart-2023/fetal-heart-outflows-1"]
    n1: ["isuog-heart-2023/fetal-heart-outflows-2"]
    n2: ["isuog-heart-2023/fetal-heart-outflows-3"]
    n3: ["isuog-heart-2023/fetal-heart-outflows-4"]
    n4: ["isuog-heart-2023/fetal-heart-outflows-5"]
    n5: ["isuog-heart-2023/fetal-heart-outflows-6"]
columns:
  - kind: text
    id: tx
    title: Diagram
    items:
      - { id: body, body: true, title: "Tracing the fetal outflow tracts" }
  - { kind: evidence, id: ev, title: Recommendations }
links: []
---

```mermaid
flowchart TD
    n0["Trace the artery from the left<br/>ventricle"]
    n1{"Anterior wall continuous with<br/>the septum and no early<br/>bifurcation?"}
    n2["From the right ventricle,<br/>identify a pulmonary artery<br/>that divides"]
    n3{"Do the arteries cross with<br/>comparable calibre and freely<br/>moving valves?"}
    n4["Complete three-vessel and<br/>tracheal views"]
    n5["Refer suspected outflow<br/>abnormalities for fetal<br/>echocardiography"]
    n0 --> n1
    n1 -->|"Yes"| n2
    n1 -->|"Abnormal"| n5
    n2 --> n3
    n3 -->|"Yes"| n4
    n3 -->|"Abnormal"| n5
```

Adapted as a clinical flowchart from Carvalho et al., Ultrasound in Obstetrics & Gynecology 61 (2023), 788–803, [ISUOG Practice Guidelines (updated): fetal cardiac screening](https://doi.org/10.1002/uog.26224), [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/). The selection, wording and layout are MedMD’s.
