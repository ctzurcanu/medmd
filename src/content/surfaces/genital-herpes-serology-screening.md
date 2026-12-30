---
title: 'Genital herpes blood tests in people without symptoms'
license: uspstf
diagram:
  summary: 'When a request for HSV antibodies is routine screening and when past symptoms or immunosuppression change the clinical question.'
  topic: 'Sexual health'
  status: draft
  drafted: 2026-12-30
  conditions: [{ name: 'Genital herpes' }, { name: 'Herpes simplex virus infection' }]
  specialties: [General practice, Sexual health]
  systems: [Reproductive system]
  stages: [Screening]
  patients: [Adolescents, Adults, Pregnant women]
  boxes:
    start: [uspstf-hsv-2023/scope]
    history: [uspstf-hsv-2023/scope]
    clinical: [uspstf-hsv-2023/scope]
    immune: [uspstf-hsv-2023/exception]
    individual: [uspstf-hsv-2023/exception]
    avoid: [uspstf-hsv-2023/avoid]
    explain: [uspstf-hsv-2023/harm]
columns:
  - kind: text
    id: tx
    title: Diagram
    items:
      - { id: body, body: true, title: 'Genital herpes blood tests in people without symptoms' }
  - { kind: evidence, id: ev, title: Recommendations }
links: []
---

```mermaid
flowchart TD
  start["Adolescent or adult requesting<br/>a blood test for genital herpes"] --> history{"Known genital herpes or<br/>symptoms now or in the past?"}
  history -->|Yes| clinical(["Use diagnostic or outbreak care<br/>according to the history"])
  history -->|No| immune{"HIV or another cause<br/>of immunosuppression?"}
  immune -->|Yes| individual(["Use condition-specific assessment"])
  immune -->|No| avoid["Do not routinely screen for HSV<br/>antibodies, including in pregnancy"]
  avoid --> explain(["Discuss false positives and<br/>uncertain benefit of treatment"])
```

HSV means herpes simplex virus. Testing an [active genital lesion](../genital-herpes-lesion-testing/) and [managing known infection](../genital-herpes-treatment/) are separate decisions.
