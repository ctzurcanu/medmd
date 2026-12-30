---
title: "Measuring amniotic fluid in the third trimester"
license: cc-by-4.0
diagram:
  summary: "Choose a clear pocket and distinguish low from high fluid volume."
  topic: Pregnancy and newborn
  status: draft
  drafted: 2026-12-30
  conditions: [{"name": "Oligohydramnios"}, {"name": "Polyhydramnios"}]
  specialties: ["Obstetrics"]
  systems: ["Reproductive system"]
  stages: ["Diagnosis"]
  patients: ["Pregnant women"]
  boxes:
    n0: ["isuog-third-2024/amniotic-fluid-measurement-1"]
    n1: ["isuog-third-2024/amniotic-fluid-measurement-2"]
    n2: ["isuog-third-2024/amniotic-fluid-measurement-3"]
    n3: ["isuog-third-2024/amniotic-fluid-measurement-4"]
    n4: ["isuog-third-2024/amniotic-fluid-measurement-5"]
    n5: ["isuog-third-2024/amniotic-fluid-measurement-6"]
    n6: ["isuog-third-2024/amniotic-fluid-measurement-7"]
    n7: ["isuog-third-2024/amniotic-fluid-measurement-8"]
columns:
  - kind: text
    id: tx
    title: Diagram
    items:
      - { id: body, body: true, title: "Measuring amniotic fluid in the third trimester" }
  - { kind: evidence, id: ev, title: Recommendations }
links: []
---

```mermaid
flowchart TD
    n0["Keep the probe perpendicular to<br/>the abdomen. Find the largest<br/>clear pocket at least 1 cm wide"]
    n1{"Could the cord lie within the<br/>pocket?"}
    n2["Use colour Doppler to exclude<br/>cord and reselect the pocket if<br/>needed"]
    n3["Measure between clear upper and<br/>lower limits. Prefer deepest<br/>vertical pocket for isolated<br/>low fluid"]
    n4{"Deepest pocket measurement?"}
    n5["Assess oligohydramnios in<br/>clinical context"]
    n6["Investigate causes of<br/>polyhydramnios"]
    n7["Record the result with other<br/>scan findings"]
    n0 --> n1
    n1 -->|"Uncertain"| n2
    n1 -->|"Clearly absent"| n3
    n2 --> n3
    n3 --> n4
    n4 -->|"At most 2 cm"| n5
    n4 -->|"Above 8 cm"| n6
    n4 -->|"Between"| n7
```

Adapted as a clinical flowchart from Khalil et al., Ultrasound in Obstetrics & Gynecology 63 (2024), 131–147, [ISUOG Practice Guidelines: performance of third-trimester obstetric ultrasound scan](https://doi.org/10.1002/uog.27538), [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/). The selection, wording and layout are MedMD’s.
