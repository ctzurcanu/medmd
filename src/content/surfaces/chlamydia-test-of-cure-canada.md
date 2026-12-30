---
title: "Chlamydia follow-up in Canada"
license: ogl-canada
diagram:
  summary: "Distinguish an early test of cure from later screening for reinfection, including follow-up for LGV."
  topic: Sexual health
  status: draft
  drafted: 2026-12-30
  conditions: [{ name: "Chlamydia" }, { name: "Lymphogranuloma venereum" }]
  specialties: ["Sexual health", "Infectious diseases"]
  systems: ["Reproductive system"]
  stages: ["Follow-up"]
  patients: ["Adults", "Adolescents", "Pregnant women"]
  boxes:
    start: [phac-chlamydia-treatment-2022/children, phac-chlamydia-treatment-2022/indications, phac-chlamydia-treatment-2022/lgv]
    lgv: [phac-chlamydia-treatment-2022/lgv]
    follow: [phac-chlamydia-treatment-2022/lgv]
    needs: [phac-chlamydia-treatment-2022/indications]
    course: [phac-chlamydia-treatment-2022/indications]
    test: [phac-chlamydia-treatment-2022/interval]
    usual: [phac-chlamydia-treatment-2022/indications]
    screen: [phac-chlamydia-treatment-2022/retest]
columns:
  - kind: text
    id: tx
    title: Diagram
    items:
      - { id: body, body: true, title: "Chlamydia follow-up in Canada" }
  - { kind: evidence, id: ev, title: Recommendations }
links: []
---

```mermaid
flowchart TD
  start["Chlamydia treatment completed"]
  lgv{"LGV?"}
  follow["Follow until symptoms resolve and test is negative"]
  needs{"Pregnancy or persistent signs or symptoms?"}
  course{"Incomplete adherence or alternative regimen?"}
  test["Test for cure by NAAT at 3 weeks"]
  usual["No routine test of cure on these criteria"]
  screen["Screen everyone for reinfection at 3 months"]
  start --> lgv
  start --> screen
  lgv -->|Yes| follow
  follow --> test
  lgv -->|No| needs
  needs -->|Yes| test
  needs -->|No| course
  course -->|Yes| test
  course -->|No| usual
```

For adults and adolescents after puberty. PHAC also recommends confirmation of cure for children before puberty, who need separate specialist assessment. LGV means lymphogranuloma venereum. NAAT means nucleic acid amplification test.
