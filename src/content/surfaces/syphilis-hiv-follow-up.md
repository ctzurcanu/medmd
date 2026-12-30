---
title: "Syphilis follow-up in people with HIV"
license: cdc-public-domain
diagram:
  summary: "How stage determines the review schedule and which findings suggest treatment failure."
  topic: Sexual health
  status: draft
  drafted: 2026-12-30
  conditions: [{ name: "Syphilis" }, { name: "HIV infection" }]
  specialties: ["Sexual health", "Infectious diseases"]
  systems: ["Reproductive system", "Immune system"]
  stages: ["Follow-up"]
  patients: ["Adults", "Adolescents"]
  boxes:
    stage: [cdc-syphilis-hiv-2021/early, cdc-syphilis-hiv-2021/latent]
    early: [cdc-syphilis-hiv-2021/early]
    latent: [cdc-syphilis-hiv-2021/latent]
    checks: [cdc-syphilis-hiv-2021/failure]
    risk: [cdc-syphilis-hiv-2021/failure]
    reassess: [cdc-syphilis-hiv-2021/failure]
    late: [cdc-syphilis-hiv-2021/slow]
    review: [cdc-syphilis-hiv-2021/slow]
columns:
  - kind: text
    id: tx
    title: Diagram
    items:
      - { id: body, body: true, title: "Syphilis follow-up in people with HIV" }
  - { kind: evidence, id: ev, title: Recommendations }
links: []
---

```mermaid
flowchart TD
  stage{"Which stage was treated?"}
  early["Primary or secondary<br/>Review at 3, 6, 9, 12 and 24 months"]
  latent["Latent<br/>Review at 6, 12, 18 and 24 months"]
  checks["Look for persistent or recurrent symptoms and a sustained titre rise"]
  risk{"Symptoms or fourfold rise lasting over two weeks?"}
  reassess["Review exposures and neurological findings for possible failure"]
  late["At month 24, check for a fourfold decline"]
  review["Consider further evaluation and retreatment"]
  stage --> early
  stage --> latent
  early --> checks
  latent --> checks
  checks --> risk
  risk -->|Yes| reassess
  risk -->|No| late
  late -->|Insufficient decline| review
```

At each visit review symptoms and quantitative nontreponemal titres. A slow decline alone is different from a sustained rise. Additional treatment may offer little benefit when the initial titre was low. Continue at least annual monitoring in this situation.
