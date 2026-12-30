---
title: "Investigating polyhydramnios"
license: cc-by-4.0
diagram:
  summary: "Look for fetal, placental and maternal causes before classifying excess fluid as unexplained."
  topic: Pregnancy and newborn
  status: draft
  drafted: 2026-12-30
  conditions: [{"name": "Polyhydramnios"}]
  specialties: ["Obstetrics"]
  systems: ["Reproductive system"]
  stages: ["Diagnosis", "Follow-up"]
  patients: ["Pregnant women"]
  boxes:
    n0: ["isuog-third-2024/polyhydramnios-cause-1"]
    n1: ["isuog-third-2024/polyhydramnios-cause-2"]
    n2: ["isuog-third-2024/polyhydramnios-cause-3"]
    n3: ["isuog-third-2024/polyhydramnios-cause-4"]
    n4: ["isuog-third-2024/polyhydramnios-cause-5"]
    n5: ["isuog-third-2024/polyhydramnios-cause-6"]
    n6: ["isuog-third-2024/polyhydramnios-cause-7"]
columns:
  - kind: text
    id: tx
    title: Diagram
    items:
      - { id: body, body: true, title: "Investigating polyhydramnios" }
  - { kind: evidence, id: ev, title: Recommendations }
links: []
---

```mermaid
flowchart TD
    n0["Excess amniotic fluid<br/>identified"]
    n1["Review maternal diabetes status<br/>and examine fetal anatomy and<br/>placenta in detail"]
    n2["Assess for anaemia, including<br/>middle cerebral artery peak<br/>systolic velocity"]
    n3["Review prior screening for<br/>chromosomal abnormalities and<br/>congenital infections"]
    n4{"Underlying cause identified?"}
    n5["Direct management towards the<br/>cause"]
    n6["Only classify as idiopathic<br/>after investigation. Mild<br/>unexplained cases usually need<br/>follow-up alone"]
    n0 --> n1
    n1 --> n2
    n2 --> n3
    n3 --> n4
    n4 -->|"Yes"| n5
    n4 -->|"No"| n6
```

Adapted as a clinical flowchart from Khalil et al., Ultrasound in Obstetrics & Gynecology 63 (2024), 131–147, [ISUOG Practice Guidelines: performance of third-trimester obstetric ultrasound scan](https://doi.org/10.1002/uog.27538), [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/). The selection, wording and layout are MedMD’s.
