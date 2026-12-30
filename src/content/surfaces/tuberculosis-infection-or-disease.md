---
title: "Choosing tests for TB infection or active disease"
license: cc-by-nc-sa-3.0-igo
diagram:
  summary: "Which question a TB skin or blood test can answer in a low- or middle-income setting."
  topic: Infections
  status: draft
  drafted: 2026-12-30
  conditions: [{ name: "Tuberculosis" }]
  specialties: ["Infectious diseases", "Respiratory medicine"]
  systems: ["Respiratory system", "Immune system"]
  stages: ["Diagnosis"]
  patients: ["Adults"]
  boxes:
    reason: [who-tb-diagnosis-2026/infection, who-tb-diagnosis-2026/active]
    infectionOnly: [who-tb-diagnosis-2026/infection]
    disease: [who-tb-diagnosis-2026/active]
    standard: [who-tb-diagnosis-2026/infection]
    other: [who-tb-diagnosis-2026/infection]
    avoid: [who-tb-diagnosis-2026/active]
    where: [who-tb-diagnosis-2026/location]
columns:
  - kind: text
    id: tx
    title: Diagram
    items:
      - { id: body, body: true, title: "Choosing tests for TB infection or active disease" }
  - { kind: evidence, id: ev, title: Recommendations }
  - kind: anatomy
    id: an
    title: Anatomy
    items:
      - { id: skin, label: "Skin", select: ["FMA7163"], view: front, skin: true }
links:
  - { from: 'box:standard', to: skin, type: shown-on-body }
  - { from: 'box:other', to: skin, type: shown-on-body }
---

```mermaid
flowchart TD
  reason{"What is the clinical question?"}
  infectionOnly["Testing for TB infection"]
  disease["Possible active TB"]
  standard["Choose a tuberculin skin test or an IGRA"]
  other["A TB antigen skin test is another option"]
  avoid["Avoid using either tuberculin or IGRA for diagnosis"]
  where["Arrange molecular testing for the suspected site"]
  reason -->|Infection| infectionOnly
  reason -->|Disease| disease
  infectionOnly --> standard
  infectionOnly --> other
  disease --> avoid
  avoid --> where
```

For adults in low- and middle-income countries, including people living with HIV. An interferon-gamma release assay (IGRA) is a blood test for TB infection. This pathway presumes an indication to test.
