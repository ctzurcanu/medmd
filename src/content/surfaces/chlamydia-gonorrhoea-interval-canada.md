---
title: "How often to screen for chlamydia and gonorrhoea in Canada"
license: ogl-canada
diagram:
  summary: "Check partner changes, age and local prevalence when planning the next screening visit."
  topic: Sexual health
  status: draft
  drafted: 2026-12-30
  conditions: [{ name: "Chlamydia" }, { name: "Gonorrhoea" }]
  specialties: ["Sexual health", "General practice"]
  systems: ["Reproductive system"]
  stages: ["Screening"]
  patients: ["Adults", "Adolescents"]
  boxes:
    start: [phac-gonorrhoea-screening-2026/ng-interval, phac-chlamydia-screening-2025/ct-interval]
    partners: [phac-gonorrhoea-screening-2026/ng-interval, phac-chlamydia-screening-2025/ct-interval]
    short: [phac-gonorrhoea-screening-2026/ng-interval, phac-chlamydia-screening-2025/ct-interval]
    age: [phac-gonorrhoea-screening-2026/ng-interval, phac-chlamydia-screening-2025/ct-interval]
    annual: [phac-gonorrhoea-screening-2026/ng-interval, phac-chlamydia-screening-2025/ct-interval]
    assess: [phac-gonorrhoea-screening-2026/ng-prevalence, phac-chlamydia-screening-2025/ct-prevalence]
    high: [phac-gonorrhoea-screening-2026/ng-prevalence, phac-chlamydia-screening-2025/ct-prevalence]
    opt: [phac-gonorrhoea-screening-2026/ng-prevalence, phac-chlamydia-screening-2025/ct-prevalence]
    usual: [phac-gonorrhoea-screening-2026/ng-interval, phac-chlamydia-screening-2025/ct-interval, phac-gonorrhoea-screening-2026/ng-prevalence]
columns:
  - kind: text
    id: tx
    title: Diagram
    items:
      - { id: body, body: true, title: "How often to screen for chlamydia and gonorrhoea in Canada" }
  - { kind: evidence, id: ev, title: Recommendations }
links: []
---

```mermaid
flowchart TD
  start["Plan routine screening for both infections"]
  partners{"Multiple partners or a new partner since last test?"}
  short["Offer every 3 to 6 months"]
  age{"Under 30?"}
  annual["Offer yearly screening"]
  assess["Review individual risk and local prevalence"]
  high{"High prevalence in this population?"}
  opt["Consider opt-out screening as often as every 3 months"]
  usual["Use age and risk to guide timing"]
  start --> partners
  partners -->|Yes| short
  partners -->|No| age
  age -->|Yes| annual
  age -->|No| assess
  short --> assess
  annual --> assess
  assess --> high
  high -->|Yes| opt
  high -->|No| usual
```

For sexually active adults and adolescents without symptoms outside pregnancy. Opt-out screening gives each person a chance to decline. Use the pregnancy schedule for antenatal care and the infection-specific follow-up schedule after treatment.
