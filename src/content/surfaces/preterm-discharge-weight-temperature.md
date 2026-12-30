---
title: "Weight and temperature before discharge after preterm birth"
license: cc-by-4.0
diagram:
  summary: "Review current weight, recent growth and temperature in an open cot alongside the other discharge criteria."
  topic: Pregnancy and newborn
  status: draft
  drafted: 2026-12-30
  conditions: [{ name: "Preterm birth" }]
  specialties: [Neonatology, Paediatrics]
  systems: [Whole body]
  stages: [Follow-up]
  patients: [Newborns]
  boxes:
    start: [ar-preterm-follow-up-2023/r01, ar-preterm-follow-up-2023/r02, ar-preterm-follow-up-2023/r03]
    temperature: [ar-preterm-follow-up-2023/r03]
    weight: [ar-preterm-follow-up-2023/r01, ar-preterm-follow-up-2023/r02]
    unlikely: [ar-preterm-follow-up-2023/r02]
    unclear: [ar-preterm-follow-up-2023/r01, ar-preterm-follow-up-2023/r02]
    gain: [ar-preterm-follow-up-2023/r01]
    ready: [ar-preterm-follow-up-2023/r01]
    review: [ar-preterm-follow-up-2023/r01]
columns:
  - kind: text
    id: tx
    title: Diagram
    items:
      - { id: body, body: true, title: "Weight and temperature before discharge after preterm birth" }
  - { kind: evidence, id: ev, title: Recommendations }
links: []
---

```mermaid
flowchart TD
  start["Preterm infant approaching discharge"] --> temperature["Check for axillary temperature<br/>of at least 36.5 °C in an open cot"]
  start --> weight{"Current weight?"}
  weight -->|1,500 g or less| unlikely["Do not discharge"]
  weight -->|above 1,500 g but below 2,000 g| unclear["No specific discharge threshold<br/>in this weight range"]
  weight -->|at least 2,000 g| gain{"Sustained gain over<br/>the past week?"}
  gain -->|yes| ready["Weight criterion supports<br/>further discharge assessment"]
  gain -->|no| review["Suggested weight gain<br/>criterion unmet"]
```

Point at a box to see its supporting recommendation.

Argentina does not specify a decision based on weight alone between 1,500 and 2,000 g. Check temperature while fully clothed at a room temperature of 20–25 °C. Other discharge criteria still apply.
