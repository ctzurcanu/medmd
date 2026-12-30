---
title: "Early assessment for cerebral palsy after preterm birth"
license: cc-by-4.0
diagram:
  summary: "Choose age-appropriate standardised assessments for infants with known perinatal risks, including when imaging is unavailable."
  topic: Pregnancy and newborn
  status: draft
  drafted: 2026-12-30
  conditions: [{ name: "Preterm birth" }, { name: "Cerebral palsy" }]
  specialties: [Paediatrics, Neurology]
  systems: [Nervous system]
  stages: [Screening, Diagnosis]
  patients: [Infants, Children]
  boxes:
    start: [ar-preterm-follow-up-2023/r66]
    age: [ar-preterm-follow-up-2023/r67, ar-preterm-follow-up-2023/r68, ar-preterm-follow-up-2023/r69]
    early: [ar-preterm-follow-up-2023/r67, ar-preterm-follow-up-2023/r68]
    scan: [ar-preterm-follow-up-2023/r67, ar-preterm-follow-up-2023/r68]
    image: [ar-preterm-follow-up-2023/r67]
    clinical: [ar-preterm-follow-up-2023/r68]
    later: [ar-preterm-follow-up-2023/r69]
    laterimage: [ar-preterm-follow-up-2023/r69]
    obtain: [ar-preterm-follow-up-2023/r69]
    proceed: [ar-preterm-follow-up-2023/r70]
    action: [ar-preterm-follow-up-2023/r64]
    support: [ar-preterm-follow-up-2023/r65]
columns:
  - kind: text
    id: tx
    title: Diagram
    items:
      - { id: body, body: true, title: "Early assessment for cerebral palsy after preterm birth" }
  - { kind: evidence, id: ev, title: Recommendations }
  - kind: anatomy
    id: an
    title: Anatomy
    items:
      - { id: brain, label: Brain, select: ['ZA:collection:Brain'], view: front }
links:
  - { from: 'box:start', to: brain, type: shown-on-body }
---

```mermaid
flowchart TD
  start["Preterm infant with known perinatal risks<br/>Assess early for cerebral palsy"] --> age{"Corrected age?"}
  age -->|under 5 months| early["Review risk history and use<br/>standardised motor assessment"]
  early --> scan{"Imaging available?"}
  scan -->|yes| image["Include neuroimaging"]
  scan -->|no| clinical["Use history and motor assessment"]
  age -->|over 5 months and under 2 years| later["Review risk history and use<br/>standardised neurological<br/>and motor assessments"]
  later --> laterimage{"Imaging available?"}
  laterimage -->|yes| obtain["Include neuroimaging"]
  laterimage -->|no| proceed["Proceed with neurological<br/>assessment without delay"]
  start -->|neuromotor disorder suspected| action["Offer early intervention<br/>and targeted surveillance"]
  action --> support["Support caregivers emotionally"]
```

Point at a box to see its supporting recommendation.

Argentina’s panel uses age bands below and above five months without specifying the exact boundary. Suspected impairment warrants intervention even before diagnostic confirmation.
