---
title: "Interpreting the fetal three-vessel view"
license: cc-by-4.0
diagram:
  summary: "Compare number, arrangement and relative size of vessels above the heart."
  topic: Pregnancy and newborn
  status: draft
  drafted: 2026-12-30
  conditions: [{"name": "Congenital heart disease"}]
  specialties: ["Obstetrics", "Cardiology"]
  systems: ["Reproductive system", "Cardiovascular system"]
  stages: ["Screening"]
  patients: ["Pregnant women"]
  boxes:
    n0: ["isuog-heart-2023/fetal-heart-three-vessels-1"]
    n1: ["isuog-heart-2023/fetal-heart-three-vessels-2"]
    n2: ["isuog-heart-2023/fetal-heart-three-vessels-3"]
    n3: ["isuog-heart-2023/fetal-heart-three-vessels-4"]
    n4: ["isuog-heart-2023/fetal-heart-three-vessels-5"]
    n5: ["isuog-heart-2023/fetal-heart-three-vessels-6"]
columns:
  - kind: text
    id: tx
    title: Diagram
    items:
      - { id: body, body: true, title: "Interpreting the fetal three-vessel view" }
  - { kind: evidence, id: ev, title: Recommendations }
links: []
---

```mermaid
flowchart TD
    n0["Sweep upwards from the<br/>ventricular outflows even if<br/>the four chambers look normal"]
    n1["Identify pulmonary artery,<br/>aorta and superior vena cava<br/>from fetal left to right"]
    n2{"Pulmonary artery most anterior<br/>and superior vena cava most<br/>posterior?"}
    n3{"Do vessel diameters decrease<br/>from left to right?"}
    n4["Continue to the<br/>three-vessel-and-trachea view<br/>to assess the arches relative<br/>to the airway"]
    n5["Evaluate suspected great vessel<br/>abnormalities with fetal<br/>echocardiography"]
    n0 --> n1
    n1 --> n2
    n2 -->|"Yes"| n3
    n2 -->|"Abnormal"| n5
    n3 -->|"Yes"| n4
    n3 -->|"Abnormal"| n5
```

Adapted as a clinical flowchart from Carvalho et al., Ultrasound in Obstetrics & Gynecology 61 (2023), 788–803, [ISUOG Practice Guidelines (updated): fetal cardiac screening](https://doi.org/10.1002/uog.26224), [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/). The selection, wording and layout are MedMD’s.
