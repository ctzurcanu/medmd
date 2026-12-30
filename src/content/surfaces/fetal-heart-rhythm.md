---
title: "Fetal heart rate and rhythm at screening"
license: cc-by-4.0
diagram:
  summary: "Identify persistent slow or fast rates and frequent irregular beats needing further assessment."
  topic: Pregnancy and newborn
  status: draft
  drafted: 2026-12-30
  conditions: [{"name": "Fetal arrhythmia"}]
  specialties: ["Obstetrics", "Cardiology"]
  systems: ["Reproductive system", "Cardiovascular system"]
  stages: ["Screening"]
  patients: ["Pregnant women"]
  boxes:
    n0: ["isuog-heart-2023/fetal-heart-rhythm-1"]
    n1: ["isuog-heart-2023/fetal-heart-rhythm-2"]
    n2: ["isuog-heart-2023/fetal-heart-rhythm-3"]
    n3: ["isuog-heart-2023/fetal-heart-rhythm-4"]
    n4: ["isuog-heart-2023/fetal-heart-rhythm-5"]
    n5: ["isuog-heart-2023/fetal-heart-rhythm-6"]
columns:
  - kind: text
    id: tx
    title: Diagram
    items:
      - { id: body, body: true, title: "Fetal heart rate and rhythm at screening" }
  - { kind: evidence, id: ev, title: Recommendations }
links: []
---

```mermaid
flowchart TD
    n0["Check rate and rhythm in an<br/>otherwise well fetus"]
    n1{"Persistent rate of 110 beats<br/>per minute or less, or<br/>suspected heart block?"}
    n2["Arrange timely fetal cardiac<br/>specialist assessment"]
    n3{"Persistent rate of 180 beats<br/>per minute or more?"}
    n4{"Frequent ectopic beats or<br/>irregular rhythm persisting<br/>beyond one to two weeks?"}
    n5["Review transient changes in<br/>context. Repeated<br/>third-trimester decelerations<br/>need assessment for hypoxia"]
    n0 --> n1
    n1 -->|"Yes"| n2
    n1 -->|"No"| n3
    n3 -->|"Yes"| n2
    n3 -->|"No"| n4
    n4 -->|"Yes"| n2
    n4 -->|"No"| n5
```

Adapted as a clinical flowchart from Carvalho et al., Ultrasound in Obstetrics & Gynecology 61 (2023), 788–803, [ISUOG Practice Guidelines (updated): fetal cardiac screening](https://doi.org/10.1002/uog.26224), [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/). The selection, wording and layout are MedMD’s.
