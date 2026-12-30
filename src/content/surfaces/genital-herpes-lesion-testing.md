---
title: "Testing a suspected genital herpes lesion"
license: ogl-canada
diagram:
  summary: "Interpret viral test results, decide when to repeat testing and understand the limits of type-specific antibodies."
  topic: Sexual health
  status: draft
  drafted: 2026-12-30
  conditions: [{ name: "Genital herpes" }]
  specialties: ["Sexual health", "Infectious diseases"]
  systems: ["Reproductive system"]
  stages: ["Diagnosis"]
  patients: ["Adults", "Adolescents"]
  boxes:
    start: [phac-herpes-testing-2021/virus]
    test: [phac-herpes-testing-2021/virus]
    positive: [phac-herpes-testing-2021/virus]
    type: [phac-herpes-testing-2021/virus]
    suspect: [phac-herpes-testing-2021/missed, phac-herpes-testing-2021/antibodies]
    alternate: [phac-herpes-testing-2021/other]
    repeat: [phac-herpes-testing-2021/missed, phac-herpes-testing-2021/antibodies]
    newtest: [phac-herpes-testing-2021/missed]
    blood: [phac-herpes-testing-2021/antibodies]
    caution: [phac-herpes-testing-2021/limits]
columns:
  - kind: text
    id: tx
    title: Diagram
    items:
      - { id: body, body: true, title: "Testing a suspected genital herpes lesion" }
  - { kind: evidence, id: ev, title: Recommendations }
  - kind: anatomy
    id: an
    title: Anatomy
    items:
      - { id: skin, label: "Skin", select: ["FMA7163"], view: front, skin: true }
links:
  - { from: 'box:start', to: skin, type: shown-on-body }
---

```mermaid
flowchart TD
  start["Suspected genital herpes with a lesion"]
  test["Request NAAT or viral culture"]
  positive{"HSV detected?"}
  type["Identify HSV type and counsel"]
  suspect{"Still suspect genital herpes?"}
  repeat{"Can a fresh lesion be tested?"}
  newtest["Repeat viral testing, preferably NAAT"]
  blood["Consider type-specific antibody tests"]
  caution["Review timing and limits on locating infection"]
  alternate["Review other causes of genital lesions"]
  start --> test
  test --> positive
  positive -->|Yes| type
  positive -->|No| suspect
  suspect -->|Yes| repeat
  suspect -->|No| alternate
  repeat -->|Yes| newtest
  repeat -->|No| blood
  blood --> caution
```

HSV means herpes simplex virus. A nucleic acid amplification test (NAAT) is especially useful for a healing or recurrent lesion. Antibodies can take months to appear and a positive antibody test may reflect oral infection. PHAC advises against routine serological screening in people without symptoms.
