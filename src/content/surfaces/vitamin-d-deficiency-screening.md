---
title: 'Vitamin D deficiency screening in adults'
license: uspstf
diagram:
  summary: 'Separate a routine vitamin D test from evaluation of bone pain, muscle weakness or a condition requiring treatment.'
  topic: 'Metabolism and weight'
  status: draft
  drafted: 2026-12-30
  conditions: [{ name: 'Vitamin D deficiency' }]
  specialties: [General practice, Endocrinology]
  systems: [Whole body]
  stages: [Screening]
  patients: [Adults, Older adults]
  boxes:
    start: [uspstf-vitamin-d-2021/scope]
    population: [uspstf-vitamin-d-2021/scope]
    separate: [uspstf-vitamin-d-2021/scope]
    reason: [uspstf-vitamin-d-2021/scope]
    assess: [uspstf-vitamin-d-2021/scope]
    evidence: [uspstf-vitamin-d-2021/screen]
    lab: [uspstf-vitamin-d-2021/test]
columns:
  - kind: text
    id: tx
    title: Diagram
    items:
      - { id: body, body: true, title: 'Vitamin D deficiency screening in adults' }
  - { kind: evidence, id: ev, title: Recommendations }
links: []
---

```mermaid
flowchart TD
  start["Adult considering a vitamin D test"] --> population{"Pregnant or living in<br/>institutional care?"}
  population -->|Yes| separate(["Outside this screening review"])
  population -->|No| reason{"Bone pain, muscle weakness<br/>or a condition requiring vitamin D?"}
  reason -->|Yes| assess(["Assess the specific indication"])
  reason -->|No| evidence["Net benefit of routine<br/>screening remains unclear"]
  evidence -->|If considering a test| lab(["Discuss assay variability and<br/>uncertain cut-offs for 25-OH vitamin D"])
```

Testing for deficiency and taking supplements without first measuring vitamin D are separate decisions. See [supplements for primary fracture prevention](../fracture-prevention-supplements/).
