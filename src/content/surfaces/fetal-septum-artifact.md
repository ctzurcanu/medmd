---
title: "A possible gap in the fetal ventricular septum"
license: cc-by-4.0
diagram:
  summary: "Use beam angle and a sweep to distinguish a suspected defect from acoustic dropout."
  topic: Pregnancy and newborn
  status: draft
  drafted: 2026-12-30
  conditions: [{"name": "Ventricular septal defect"}]
  specialties: ["Obstetrics", "Cardiology"]
  systems: ["Reproductive system", "Cardiovascular system"]
  stages: ["Diagnosis"]
  patients: ["Pregnant women"]
  boxes:
    n0: ["isuog-heart-2023/fetal-septum-artifact-1"]
    n1: ["isuog-heart-2023/fetal-septum-artifact-2"]
    n2: ["isuog-heart-2023/fetal-septum-artifact-3"]
    n3: ["isuog-heart-2023/fetal-septum-artifact-4"]
    n4: ["isuog-heart-2023/fetal-septum-artifact-5"]
    n5: ["isuog-heart-2023/fetal-septum-artifact-6"]
    n6: ["isuog-heart-2023/fetal-septum-artifact-7"]
columns:
  - kind: text
    id: tx
    title: Diagram
    items:
      - { id: body, body: true, title: "A possible gap in the fetal ventricular septum" }
  - { kind: evidence, id: ev, title: Recommendations }
links: []
---

```mermaid
flowchart TD
    n0["Possible septal gap near the<br/>cardiac crux"]
    n1{"Is the beam parallel to the<br/>ventricular wall?"}
    n2["Acoustic dropout can mimic a<br/>gap. Reorient perpendicular to<br/>the septum"]
    n3["Sweep from the posterior septum<br/>towards the outflow tracts<br/>where feasible"]
    n4{"Does a defect remain suspected?"}
    n5["Refer for fetal<br/>echocardiography"]
    n6["Document image limitations.<br/>Very small defects can escape<br/>detection"]
    n0 --> n1
    n1 -->|"Yes"| n2
    n1 -->|"No"| n3
    n2 --> n3
    n3 --> n4
    n4 -->|"Yes"| n5
    n4 -->|"No"| n6
```

Adapted as a clinical flowchart from Carvalho et al., Ultrasound in Obstetrics & Gynecology 61 (2023), 788–803, [ISUOG Practice Guidelines (updated): fetal cardiac screening](https://doi.org/10.1002/uog.26224), [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/). The selection, wording and layout are MedMD’s.
