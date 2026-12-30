---
title: "Tuberculous meningitis in children"
license: cc-by-nc-sa-3.0-igo
diagram:
  summary: "How HIV and drug resistance risk affect the specialist choice of treatment duration."
  topic: Infections
  status: draft
  drafted: 2026-12-30
  conditions: [{ name: "Tuberculous meningitis" }]
  specialties: ["Paediatrics", "Infectious diseases", "Neurology"]
  systems: ["Nervous system"]
  stages: ["Treatment"]
  patients: ["Children"]
  boxes:
    start: [who-tb-treatment-2026/tbm-standard, who-tb-treatment-2026/tbm-adjunct]
    steroid: [who-tb-treatment-2026/tbm-adjunct]
    diagnosed: [who-tb-treatment-2026/tbm-option]
    hiv: [who-tb-treatment-2026/tbm-option]
    standard: [who-tb-treatment-2026/tbm-standard]
    choice: [who-tb-treatment-2026/tbm-option]
columns:
  - kind: text
    id: tx
    title: Diagram
    items:
      - { id: body, body: true, title: "Tuberculous meningitis in children" }
  - { kind: evidence, id: ev, title: Recommendations }
  - kind: anatomy
    id: an
    title: Anatomy
    items:
      - { id: meninges, label: "Meninges", select: ["ZA:collection:Meninges"], view: front }
links:
  - { from: 'box:start', to: meninges, type: shown-on-body }
---

```mermaid
flowchart TD
  start["Specialist care for suspected drug-susceptible TB meningitis"]
  steroid["Include an initial adjunctive corticosteroid"]
  diagnosed{"Clinical or laboratory diagnosis established?"}
  hiv{"HIV present or resistance risk uncertain?"}
  standard["Standard course of 12 months"]
  choice["Consider the six-month intensive alternative or the standard course"]
  start --> steroid
  start --> diagnosed
  diagnosed -->|Suspected only| standard
  diagnosed -->|Yes| hiv
  hiv -->|Yes| standard
  hiv -->|No, low resistance risk| choice
```

For suspected or confirmed drug-susceptible TB meningitis under specialist care. The six-month option is a different intensive regimen with very limited evidence. This chart concerns regimen selection only and does not cover emergency management.
