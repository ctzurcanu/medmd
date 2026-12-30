---
title: "Long-term follow-up after childhood cancer"
license: nci-text
diagram:
  summary: "Use treatment exposure to plan health screening and recognise educational support needs."
  topic: Cancer
  status: draft
  drafted: 2026-12-30
  conditions: [{ name: "Childhood cancer survivorship" }]
  specialties: [Oncology, Paediatrics]
  systems: [Whole body]
  stages: [Screening, Follow-up]
  patients: [Children, Adolescents, Adults]
  boxes:
    start: [nci-late-effects-hp/exposure]
    risk: [nci-late-effects-hp/risks]
    school: [nci-late-effects-hp/function]
    support: [nci-late-effects-hp/function]
    plan: [nci-late-effects-hp/plan]
columns:
  - kind: text
    id: tx
    title: Diagram
    items:
      - { id: body, body: true, title: "Long-term follow-up after childhood cancer" }
  - { kind: evidence, id: ev, title: Recommendations }
links: []
---

```mermaid
flowchart TD
  start["Survivor of childhood cancer<br/>Reconstruct treatment exposures"] --> risk["Identify health risks from treatment,<br/>other conditions and family factors"]
  risk --> school{"Difficulty with education<br/>or work?"}
  school -->|yes| support["Explore sensory, motor and cognitive<br/>effects and educational support"]
  school -->|no| plan["Document individual screening<br/>and lifestyle advice"]
  support --> plan
```

Point at a box to see its supporting recommendation.

The care plan should include relevant drug doses, radiation fields and treatment history. Specific screening intervals depend on the individual exposure.
