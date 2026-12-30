---
title: "Chlamydia and gonorrhoea screening in pregnancy in Canada"
license: ogl-canada
diagram:
  summary: "Screen at the first visit and in the third trimester, then check for gaps in testing or care at labour."
  topic: Pregnancy and newborn
  status: draft
  drafted: 2026-12-30
  conditions: [{ name: "Chlamydia" }, { name: "Gonorrhoea" }]
  specialties: ["Obstetrics", "Infectious diseases"]
  systems: ["Reproductive system"]
  stages: ["Screening"]
  patients: ["Pregnant women"]
  boxes:
    early: [phac-gonorrhoea-screening-2026/ng-prenatal, phac-chlamydia-screening-2025/ct-prenatal]
    both: [phac-gonorrhoea-screening-2026/ng-prenatal, phac-chlamydia-screening-2025/ct-prenatal]
    third: [phac-gonorrhoea-screening-2026/ng-prenatal, phac-chlamydia-screening-2025/ct-prenatal]
    record: [phac-gonorrhoea-screening-2026/ng-labour, phac-chlamydia-screening-2025/ct-labour]
    result: [phac-gonorrhoea-screening-2026/ng-labour, phac-chlamydia-screening-2025/ct-labour]
    recent: [phac-gonorrhoea-screening-2026/ng-labour, phac-chlamydia-screening-2025/ct-labour]
    positive: [phac-gonorrhoea-screening-2026/ng-labour, phac-chlamydia-screening-2025/ct-labour]
    screen: [phac-gonorrhoea-screening-2026/ng-labour, phac-chlamydia-screening-2025/ct-labour]
    none: [phac-gonorrhoea-screening-2026/ng-labour, phac-chlamydia-screening-2025/ct-labour]
columns:
  - kind: text
    id: tx
    title: Diagram
    items:
      - { id: body, body: true, title: "Chlamydia and gonorrhoea screening in pregnancy in Canada" }
  - { kind: evidence, id: ev, title: Recommendations }
  - kind: anatomy
    id: an
    title: Anatomy
    model: female-ta98
    items:
      - { id: uterus, label: "Uterus", select: ["TA98FEMALE:A09.1.03.001"], view: front }
links:
  - { from: 'box:early', to: uterus, type: shown-on-body }
---

```mermaid
flowchart TD
  early["First trimester or first prenatal visit"]
  both["Screen everyone for both infections"]
  third["Repeat in the third trimester"]
  record["Review records at labour"]
  result{"Valid prenatal results available?"}
  recent{"Third trimester screen done?"}
  positive{"Any positive test without adequate follow-up?"}
  screen["Screen at labour"]
  none["No additional screen on these criteria"]
  early --> both
  both --> third
  third --> record
  record --> result
  result -->|No| screen
  result -->|Yes| recent
  recent -->|No| screen
  recent -->|Yes| positive
  positive -->|Yes| screen
  positive -->|No| none
```

PHAC applies this schedule to all pregnancies. At labour, check the records for both infections, including follow-up of any positive result. Provincial or territorial protocols may differ.
