---
title: "Serological response to early syphilis treatment in Canada"
license: ogl-canada
diagram:
  summary: "Compare nontreponemal titre changes with the expected decline for the stage at treatment."
  topic: Sexual health
  status: draft
  drafted: 2026-12-30
  conditions: [{ name: "Syphilis" }]
  specialties: ["Sexual health", "Infectious diseases"]
  systems: ["Blood"]
  stages: ["Follow-up"]
  patients: ["Adults"]
  boxes:
    start: [phac-syphilis-treatment-2026/check]
    timing: [phac-syphilis-treatment-2026/check]
    stage: [phac-syphilis-treatment-2026/context]
    primary: [phac-syphilis-treatment-2026/primary]
    secondary: [phac-syphilis-treatment-2026/secondary]
    latent: [phac-syphilis-treatment-2026/latent]
    review: [phac-syphilis-treatment-2026/context]
    interpret: [phac-syphilis-treatment-2026/check, phac-syphilis-treatment-2026/context]
columns:
  - kind: text
    id: tx
    title: Diagram
    items:
      - { id: body, body: true, title: "Serological response to early syphilis treatment in Canada" }
  - { kind: evidence, id: ev, title: Recommendations }
links: []
---

```mermaid
flowchart TD
  start["Follow symptoms and nontreponemal titres"]
  timing["Usual checks at 3, 6 and 12 months"]
  stage{"Stage at treatment?"}
  primary["Primary<br/>4-fold drop at 6 months<br/>8-fold at 12 months"]
  secondary["Secondary<br/>8-fold drop at 6 months<br/>16-fold at 12 months"]
  latent["Early latent<br/>4-fold drop at 12 months"]
  review["Review initial titre and previous treatment"]
  interpret["Interpret trend with clinical findings"]
  start --> timing
  timing --> stage
  stage --> primary
  stage --> secondary
  stage --> latent
  primary --> review
  secondary --> review
  latent --> review
  review --> interpret
```

For adults with early syphilis outside pregnancy and without HIV or neurosyphilis. Use the clinical picture alongside the titre trend. These benchmarks alone cannot prove cure or treatment failure. Lower baseline titres and previous treatment can make the expected decline less apparent.
