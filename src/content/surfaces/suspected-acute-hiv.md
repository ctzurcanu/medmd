---
title: "Suspected acute HIV after an early negative test"
license: cdc-public-domain
diagram:
  summary: "When recent exposure warrants HIV RNA testing despite an initial negative or unclear result."
  topic: Infections
  status: draft
  drafted: 2026-12-30
  conditions: [{ name: "HIV infection" }]
  specialties: ["Infectious diseases", "General practice"]
  systems: ["Immune system"]
  stages: ["Diagnosis"]
  patients: ["Adults", "Adolescents"]
  boxes:
    exposure: [cdc-hiv-2021/suspect]
    initial: [cdc-hiv-2021/rna]
    check: [cdc-hiv-2021/rna]
    result: [cdc-hiv-2021/repeat, cdc-hiv-2021/link]
    repeat: [cdc-hiv-2021/repeat]
    refer: [cdc-hiv-2021/link]
    screen: [cdc-hiv-2021/link]
columns:
  - kind: text
    id: tx
    title: Diagram
    items:
      - { id: body, body: true, title: "Suspected acute HIV after an early negative test" }
  - { kind: evidence, id: ev, title: Recommendations }
links: []
---

```mermaid
flowchart TD
  exposure["Recent exposure and concern for acute HIV"]
  initial["Initial result negative or indeterminate"]
  check["Verify whether HIV RNA was tested and request it if needed"]
  result{"HIV RNA result?"}
  repeat["If negative, repeat testing in a few weeks"]
  refer["With acute HIV confirmed, refer immediately for care"]
  screen["Offer prevention counselling and screen for other STIs"]
  exposure --> initial
  initial --> check
  check --> result
  result -->|Negative| repeat
  result -->|Acute infection confirmed| refer
  refer --> screen
```

This is a diagnostic pathway for suspected early HIV. Assess the need for time-sensitive post-exposure care separately. A routine antibody or antigen result does not establish that the laboratory also tested for HIV RNA.
