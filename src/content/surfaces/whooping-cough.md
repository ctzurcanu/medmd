---
title: 'Whooping cough'
license: ogl-3.0
diagram:
  summary: 'Which test, when antibiotics help, and which contacts need them.'
  topic: Lungs and breathing
  status: draft
  drafted: 2026-12-27
  conditions: [{ name: 'Whooping cough' }]
  specialties: [Infectious diseases, General practice, Paediatrics]
  systems: [Respiratory system]
  stages: [Diagnosis, Treatment]
  patients: [Adults, Children]
  boxes:
    start: none
    dur: [ukhsa-pertussis-2024/pcr, ukhsa-pertussis-2024/abx]
    early: [ukhsa-pertussis-2024/pcr]
    abx: [ukhsa-pertussis-2024/which, ukhsa-pertussis-2024/abx]
    exc: [ukhsa-pertussis-2024/exc]
    late: [ukhsa-pertussis-2024/ser, ukhsa-pertussis-2024/abx]
    con: [ukhsa-pertussis-2024/g1, ukhsa-pertussis-2024/g2]
    pro: [ukhsa-pertussis-2024/pro]
    no: [ukhsa-pertussis-2024/pro]
columns:
  - kind: text
    id: tx
    title: Diagram
    items:
      - { id: body, body: true, title: 'Whooping cough' }
  - { kind: evidence, id: ev, title: Recommendations }
  - kind: anatomy
    id: an
    title: Anatomy
    items:
      - { id: lungs, label: Lungs, latin: 'pulmones', select: ['TA98PULMONARY:male:whole'], view: front }
links:
  - { from: 'box:start', to: lungs, type: shown-on-body }
---

```mermaid
flowchart TD
  start["Suspected<br/>whooping cough"] --> dur{"Cough for<br/>21 days or less?"}
  dur -->|yes| early["Swab for<br/>PCR or culture"]
  early --> abx["Macrolide antibiotic<br/>without waiting"]
  abx --> exc["Off work or school for<br/>48 hours of treatment"]
  dur -->|no| late["Serology if needed;<br/>antibiotics do not help"]
  exc --> con{"Contact with a young infant,<br/>or someone who<br/>could infect one?"}
  con -->|yes| pro["Antibiotics for all<br/>close contacts"]
  con -->|no| no["No antibiotics<br/>for contacts"]
```

Point at a box to see the recommendation behind it.

Untreated people stay away from work or school for 21 days from the start of the cough.
