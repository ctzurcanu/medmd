---
title: "Mycoplasma genitalium after treatment"
license: ogl-canada
diagram:
  summary: "Decide when to check for cure and discuss current partners to reduce reinfection."
  topic: Sexual health
  status: draft
  drafted: 2026-12-30
  conditions: [{ name: "Mycoplasma genitalium infection" }]
  specialties: ["Sexual health", "Infectious diseases"]
  systems: ["Reproductive system"]
  stages: ["Follow-up"]
  patients: ["Adults", "Adolescents"]
  boxes:
    start: [phac-mycoplasma-treatment-2021/toc]
    symptoms: [phac-mycoplasma-treatment-2021/toc]
    region: [phac-mycoplasma-treatment-2021/toc]
    usual: [phac-mycoplasma-treatment-2021/toc]
    order: [phac-mycoplasma-treatment-2021/toc]
    time: [phac-mycoplasma-treatment-2021/timing]
    failure: [phac-mycoplasma-treatment-2021/expert]
    contacts: [phac-mycoplasma-treatment-2021/partners]
columns:
  - kind: text
    id: tx
    title: Diagram
    items:
      - { id: body, body: true, title: "Mycoplasma genitalium after treatment" }
  - { kind: evidence, id: ev, title: Recommendations }
links: []
---

```mermaid
flowchart TD
  start["Completed treatment for M. genitalium"]
  symptoms{"Symptoms persist or return?"}
  region{"Documented high resistance where the person lives?"}
  usual["Neither indication for a test of cure applies"]
  order["Arrange a test of cure"]
  time["Wait at least 3 weeks from treatment completion for NAAT"]
  failure["Consider expert advice if treatment failure is suspected"]
  contacts["Discuss current partner care and barrier use"]
  start --> contacts
  start --> symptoms
  symptoms -->|Yes| order
  symptoms -->|Yes| failure
  symptoms -->|No| region
  region -->|Yes| order
  region -->|No| usual
  order --> time
```

PHAC recommends waiting at least three weeks after treatment before a nucleic acid amplification test (NAAT) for cure. The ideal timing remains uncertain. Persistent symptoms still warrant clinical assessment.
