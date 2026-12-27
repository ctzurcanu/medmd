---
title: 'Puberty that begins too early'
license: cc-by-nc-4.0
diagram:
  summary: 'Girls under 8, boys under 9.'
  topic: Children and adolescents
  status: draft
  drafted: 2026-12-27
  conditions: [{ name: 'Central precocious puberty' }]
  specialties: [Endocrinology, Paediatrics]
  systems: [Endocrine system]
  stages: [Diagnosis, Treatment]
  patients: [Children]
  boxes:
    start: none
    bone: [kspe-cpp-2022/ba]
    fast: [kspe-cpp-2022/obs]
    watch: [kspe-cpp-2022/obs]
    test: [kspe-cpp-2022/gnrh]
    oth: none
    mri: [kspe-cpp-2022/mri]
    treat: [kspe-cpp-2022/treat, kspe-cpp-2022/late]
    fu: [kspe-cpp-2022/fu]
    stop: [kspe-cpp-2022/stop]
columns:
  - kind: text
    id: tx
    title: Diagram
    items:
      - { id: body, body: true, title: 'Puberty that begins too early' }
  - { kind: evidence, id: ev, title: Recommendations }
  - kind: anatomy
    id: an
    title: Anatomy
    items:
      - { id: brain, label: Brain, latin: 'encephalon', select: ['ZA:collection:Brain'], view: side }
links:
  - { from: 'box:mri', to: brain, type: shown-on-body }
---

```mermaid
flowchart TD
  start["Breasts before 8 years, or testicles<br/>growing before 9 years"] --> bone["Growth curve and<br/>bone age"]
  bone --> fast{"Going<br/>fast?"}
  fast -->|not clear| watch["Look again in<br/>3–6 months"]
  watch --> fast
  fast -->|yes| test{"LH over 5 after<br/>the hormone test?"}
  test -->|no| oth["Look at ovaries, testicles<br/>and adrenal glands"]
  test -->|yes| mri["Brain MRI: all boys,<br/>girls under 6"]
  mri --> treat["GnRH agonist injection, monthly<br/>or every 3 months"]
  treat --> fu["Check every<br/>3–6 months"]
  fu --> stop["Decide together when to stop,<br/>often around 11 years"]
```

Point at a box to see the recommendation behind it.

The ages at which puberty is early, what to look at when the test is negative and 11 years are general knowledge.
