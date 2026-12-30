---
title: "Uncertain syphilis results after a treponemal screen"
license: ogl-canada
diagram:
  summary: "Resolve a borderline screen or an indeterminate confirmatory test under the Canadian reverse sequence approach."
  topic: Sexual health
  status: draft
  drafted: 2026-12-30
  conditions: [{ name: "Syphilis" }]
  specialties: ["Sexual health", "Infectious diseases"]
  systems: ["Blood"]
  stages: ["Diagnosis"]
  patients: ["Adults", "Adolescents"]
  boxes:
    start: [phac-syphilis-testing-2024/reverse]
    which: [phac-syphilis-testing-2024/borderline, phac-syphilis-testing-2024/indeterminate]
    border: [phac-syphilis-testing-2024/borderline]
    confirm: [phac-syphilis-testing-2024/borderline, phac-syphilis-testing-2024/reactive]
    past: [phac-syphilis-testing-2024/reactive]
    repeat: [phac-syphilis-testing-2024/borderline, phac-syphilis-testing-2024/early]
    positive: [phac-syphilis-testing-2024/indeterminate]
    again: [phac-syphilis-testing-2024/indeterminate]
    same: [phac-syphilis-testing-2024/indeterminate]
    expert: [phac-syphilis-testing-2024/reverse]
columns:
  - kind: text
    id: tx
    title: Diagram
    items:
      - { id: body, body: true, title: "Uncertain syphilis results after a treponemal screen" }
  - { kind: evidence, id: ev, title: Recommendations }
links: []
---

```mermaid
flowchart TD
  start["Uncertain reverse sequence results"]
  which{"Which pattern?"}
  border["Borderline screen and nonreactive RPR"]
  confirm{"Second treponemal test reactive?"}
  past["Review past therapy and possible early or late disease"]
  repeat["Repeat serology for possible early infection"]
  positive["Positive screen with indeterminate confirmation"]
  again["Repeat serology regardless of RPR"]
  same["If unchanged, a false positive is likely"]
  expert["Interpret with an experienced clinician"]
  start --> which
  which --> border
  which --> positive
  border --> confirm
  confirm -->|Yes| past
  confirm -->|No or unavailable| repeat
  positive --> again
  again --> same
  same --> expert
  past --> expert
  repeat --> expert
```

For the reverse sequence, which starts with a treponemal antibody test. RPR means rapid plasma reagin. Discuss uncertain results with an experienced colleague. If early primary syphilis is suspected, PHAC advises repeat treponemal and nontreponemal testing after two to four weeks when the first tests may have preceded antibody development.
