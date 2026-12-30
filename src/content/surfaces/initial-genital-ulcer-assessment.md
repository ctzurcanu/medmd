---
title: "First assessment of genital, anal or perianal ulcers"
license: cdc-public-domain
diagram:
  summary: "Which infections to investigate together and when to treat before results return."
  topic: Sexual health
  status: draft
  drafted: 2026-12-30
  conditions: [{ name: "Genital ulcers" }]
  specialties: ["Sexual health", "Infectious diseases"]
  systems: ["Reproductive system", "Skin"]
  stages: ["Diagnosis", "Treatment"]
  patients: ["Adults", "Adolescents"]
  boxes:
    ulcer: [cdc-genital-ulcers-2021/ulcer-tests]
    syphilis: [cdc-genital-ulcers-2021/ulcer-tests]
    herpes: [cdc-genital-ulcers-2021/ulcer-tests]
    hiv: [cdc-genital-ulcers-2021/ulcer-hiv]
    assess: [cdc-genital-ulcers-2021/ulcer-early]
    early: [cdc-genital-ulcers-2021/ulcer-early]
    first: [cdc-genital-ulcers-2021/ulcer-early]
columns:
  - kind: text
    id: tx
    title: Diagram
    items:
      - { id: body, body: true, title: "First assessment of genital, anal or perianal ulcers" }
  - { kind: evidence, id: ev, title: Recommendations }
  - kind: anatomy
    id: an
    title: Anatomy
    model: female-ta98
    items:
      - { id: anal, label: "Anal canal", select: ["TAGROUP:A05.7.05.001"], view: front }
links:
  - { from: 'box:ulcer', to: anal, type: shown-on-body }
---

```mermaid
flowchart TD
  ulcer["New genital, anal or perianal ulcer"]
  syphilis["Syphilis serology and lesion assessment"]
  herpes["Herpes lesion test and type-specific serology"]
  hiv["HIV testing unless HIV is already known"]
  assess["Assess clinical findings and exposure at this visit"]
  early["Treat suspected infectious syphilis promptly"]
  first["Treat a suspected first episode of genital herpes promptly"]
  ulcer --> syphilis
  ulcer --> herpes
  ulcer --> hiv
  syphilis --> assess
  herpes --> assess
  hiv --> assess
  assess --> early
  assess --> first
```

History and appearance alone can mislead. Consider local prevalence and travel, and test for chancroid where it is common. CDC recommends presumptive syphilis treatment after testing for men who have sex with men presenting with a genital ulcer.
