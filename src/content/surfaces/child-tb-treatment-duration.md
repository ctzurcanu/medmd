---
title: "Short-course TB treatment in children"
license: cc-by-nc-sa-3.0-igo
diagram:
  summary: "How disease extent, previous treatment and HIV affect the choice of a four-month paediatric regimen."
  topic: Infections
  status: draft
  drafted: 2026-12-30
  conditions: [{ name: "Tuberculosis" }]
  specialties: ["Paediatrics", "Infectious diseases"]
  systems: ["Respiratory system"]
  stages: ["Treatment"]
  patients: ["Children", "Adolescents"]
  boxes:
    start: [who-tb-treatment-2026/extent]
    severity: [who-tb-treatment-2026/extent]
    risk: [who-tb-treatment-2026/exceptions]
    six: [who-tb-treatment-2026/short-child, who-tb-treatment-2026/exceptions]
    hiv: [who-tb-treatment-2026/hiv-child]
    four: [who-tb-treatment-2026/short-child]
    review: [who-tb-treatment-2026/hiv-child]
    monitor: [who-tb-treatment-2026/hiv-child]
columns:
  - kind: text
    id: tx
    title: Diagram
    items:
      - { id: body, body: true, title: "Short-course TB treatment in children" }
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
  start["Drug-susceptible TB in a child or adolescent"]
  severity{"Meets WHO non-severe criteria?"}
  risk{"Severe acute malnutrition or TB treatment in the past two years?"}
  six["Use or favour the standard six-month course"]
  hiv{"Living with HIV?"}
  four["Use the four-month paediatric course"]
  review["Review immune status, HIV treatment and other infections"]
  monitor["If using four months, monitor closely and extend to six for poor progress"]
  start --> severity
  severity -->|No| six
  severity -->|Yes| risk
  risk -->|Yes| six
  risk -->|No| hiv
  hiv -->|No| four
  hiv -->|Yes| review
  review --> monitor
```

For patients older than 3 months and under 16 years who weigh at least 3 kg, with drug-susceptible TB involving the lungs, pleura or peripheral lymph nodes. Exclude suspected drug resistance and severe disease outside these sites before using this chart. The shorter course differs from the adult four-month regimen.
