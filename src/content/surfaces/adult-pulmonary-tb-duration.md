---
title: "Treatment length for drug-susceptible pulmonary TB in adults"
license: cc-by-nc-sa-3.0-igo
diagram:
  summary: "When to discuss a four-month option alongside the standard six-month course."
  topic: Infections
  status: draft
  drafted: 2026-12-30
  conditions: [{ name: "Tuberculosis" }]
  specialties: ["Infectious diseases", "Respiratory medicine"]
  systems: ["Respiratory system"]
  stages: ["Treatment"]
  patients: ["Adults"]
  boxes:
    start: [who-tb-treatment-2026/standard, who-tb-treatment-2026/short-adult]
    size: [who-tb-treatment-2026/short-exclusions]
    maternal: [who-tb-treatment-2026/short-exclusions]
    hiv: [who-tb-treatment-2026/short-exclusions]
    standard: [who-tb-treatment-2026/standard]
    choice: [who-tb-treatment-2026/short-adult, who-tb-treatment-2026/short-choice]
    support: [who-tb-treatment-2026/short-choice]
columns:
  - kind: text
    id: tx
    title: Diagram
    items:
      - { id: body, body: true, title: "Treatment length for drug-susceptible pulmonary TB in adults" }
  - { kind: evidence, id: ev, title: Recommendations }
  - kind: anatomy
    id: an
    title: Anatomy
    items:
      - { id: lungs, label: "Lungs", select: ["TA98PULMONARY:male:whole"], view: front }
links:
  - { from: 'box:start', to: lungs, type: shown-on-body }
---

```mermaid
flowchart TD
  start["New drug-susceptible pulmonary TB in an adult"]
  size{"Under 40 kg?"}
  maternal{"Pregnant, postpartum or breastfeeding?"}
  hiv{"HIV and CD4 below 100 cells/mm³?"}
  standard["Standard six-month daily regimen"]
  choice["Discuss the four-month option and standard course with the TB team"]
  support["Arrange support throughout treatment"]
  start --> size
  size -->|Yes| standard
  size -->|No| maternal
  maternal -->|Yes| standard
  maternal -->|No| hiv
  hiv -->|Yes| standard
  hiv -->|No| choice
  standard --> support
  choice --> support
```

For adults with newly diagnosed drug-susceptible disease confined to the lungs. The shorter option uses rifapentine and moxifloxacin as part of a distinct regimen. Never shorten a standard six-month prescription on the basis of this chart. Review medication suitability and resistance results with the TB team.
