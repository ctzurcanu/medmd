---
title: "Eye and ear symptoms with reactive syphilis tests"
license: cdc-public-domain
diagram:
  summary: "When eye or hearing symptoms require specialist care and a cerebrospinal fluid examination."
  topic: Sexual health
  status: draft
  drafted: 2026-12-30
  conditions: [{ name: "Ocular syphilis" }, { name: "Otosyphilis" }]
  specialties: ["Infectious diseases", "Ophthalmology", "Otolaryngology"]
  systems: ["Nervous system", "Sense organs"]
  stages: ["Diagnosis"]
  patients: ["Adults", "Adolescents"]
  boxes:
    start: [cdc-neurosyphilis-2021/ocular, cdc-neurosyphilis-2021/otic]
    exam: [cdc-neurosyphilis-2021/neuro]
    abnormal: [cdc-neurosyphilis-2021/neuro]
    csf: [cdc-neurosyphilis-2021/neuro]
    site: [cdc-neurosyphilis-2021/ocular, cdc-neurosyphilis-2021/otic]
    eye: [cdc-neurosyphilis-2021/ocular]
    ear: [cdc-neurosyphilis-2021/otic]
    uncertain: [cdc-neurosyphilis-2021/ocular-fluid]
    omit: [cdc-neurosyphilis-2021/ocular-fluid, cdc-neurosyphilis-2021/otic]
columns:
  - kind: text
    id: tx
    title: Diagram
    items:
      - { id: body, body: true, title: "Eye and ear symptoms with reactive syphilis tests" }
  - { kind: evidence, id: ev, title: Recommendations }
  - kind: anatomy
    id: an
    title: Anatomy
    items:
      - { id: meninges, label: "Meninges", select: ["ZA:collection:Meninges"], view: front }
      - { id: eyes, label: "Eyes", select: ["TA98GROUP:A15.2.01.001"], view: front }
      - { id: cochlea, label: "Cochlea", select: ["ZA:collection:Cochlea"], view: front }
links:
  - { from: 'box:csf', to: meninges, type: shown-on-body }
  - { from: 'box:eye', to: eyes, type: shown-on-body }
  - { from: 'box:ear', to: cochlea, type: shown-on-body }
---

```mermaid
flowchart TD
  start["Reactive syphilis test with eye or hearing symptoms"]
  exam["Examine the nervous system and cranial nerves"]
  abnormal{"Neurological findings?"}
  csf["Examine cerebrospinal fluid before treatment"]
  site{"Isolated symptoms?"}
  eye["Full eye examination<br/>Immediate referral if ocular syphilis suspected"]
  ear["Involve an ear specialist"]
  uncertain["Spinal fluid examination may help"]
  omit["Routine spinal fluid examination unnecessary before treatment"]
  start --> exam
  exam --> abnormal
  abnormal -->|Yes| csf
  abnormal -->|No| site
  site -->|Eye| eye
  site -->|Hearing| ear
  eye -->|No ocular findings| uncertain
  eye -->|Confirmed ocular findings| omit
  ear --> omit
```

Refer suspected ocular syphilis to ophthalmology immediately. Manage otosyphilis with an ear specialist. Both require neurosyphilis treatment, including ocular disease with normal spinal fluid. This chart addresses assessment before treatment.
