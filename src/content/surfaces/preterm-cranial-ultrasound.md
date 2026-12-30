---
title: "Cranial ultrasound after preterm birth"
license: cc-by-4.0
diagram:
  summary: "Time early and follow-up brain imaging according to gestational age and clinical course."
  topic: Pregnancy and newborn
  status: draft
  drafted: 2026-12-30
  conditions: [{ name: "Preterm birth" }]
  specialties: [Neonatology, Paediatrics]
  systems: [Nervous system]
  stages: [Screening, Follow-up]
  patients: [Newborns]
  boxes:
    start: [ar-preterm-follow-up-2023/r13]
    age: [ar-preterm-follow-up-2023/r14]
    early: [ar-preterm-follow-up-2023/r14]
    later: [ar-preterm-follow-up-2023/r15]
    further: [ar-preterm-follow-up-2023/r16]
    finish: [ar-preterm-follow-up-2023/r17]
columns:
  - kind: text
    id: tx
    title: Diagram
    items:
      - { id: body, body: true, title: "Cranial ultrasound after preterm birth" }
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
  start["Preterm infant in neonatal intensive care<br/>Measure head circumference"] --> age{"Gestation at birth?"}
  age -->|32 weeks or less| early["Cranial ultrasound<br/>within the first week"]
  age -->|over 32 weeks| later["Cranial ultrasound<br/>during admission"]
  early --> further["Individualise repeat scans<br/>according to findings and course"]
  later --> further
  further --> finish["Complete the ultrasound review<br/>at 36–40 weeks"]
```

Point at a box to see its supporting recommendation.

This pathway follows Argentina’s guidance for screening and follow-up in neonatal care. The 36–40 week assessment applies regardless of earlier ultrasound findings.
