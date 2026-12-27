---
title: "Syphilis: screening"
license: uspstf
diagram:
  summary: "Who is tested for syphilis outside pregnancy, in which order, and how often."
  topic: Sexual health
  status: draft
  drafted: 2026-12-27
  conditions: [{ name: Syphilis }]
  specialties: [General practice, Infectious diseases]
  systems: [Reproductive system]
  stages: [Screening, Diagnosis]
  patients: [Adults, Adolescents]
  boxes:
    start: none
    risk: [uspstf-syphilis-2022/screen, uspstf-syphilis-2022/risk]
    no: [uspstf-syphilis-2022/screen]
    first: [uspstf-syphilis-2022/test]
    re: [uspstf-syphilis-2022/test]
    second: [uspstf-syphilis-2022/test]
    conf: [uspstf-syphilis-2022/test, uspstf-syphilis-2022/positive]
    treat: none
    again: [uspstf-syphilis-2022/interval]
columns:
  - kind: text
    id: tx
    title: Diagram
    items:
      - { id: body, body: true, title: "Syphilis: screening" }
  - { kind: evidence, id: ev, title: Recommendations }
links: []
---

```mermaid
flowchart TD
  start["Adolescent or adult, not pregnant, without symptoms"]
  risk{"At increased risk?"}
  no(["No routine screening"])
  first["First test: VDRL or RPR, or a treponemal test"]
  re{"Reactive?"}
  second["Confirm with the other kind of test"]
  conf{"Confirmed?"}
  treat(["Treating syphilis"])
  again(["Repeat yearly, or every 3 to 6 months at high risk"])
  start --> risk
  risk -->|"no"| no
  risk -->|"yes"| first
  first --> re
  re -->|"no"| again
  re -->|"yes"| second
  second --> conf
  conf -->|"yes"| treat
  conf -->|"no"| again
  click treat "/diagrams/syphilis-treatment"
```
