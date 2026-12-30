---
title: "When to investigate pneumonia after drowning"
license: us-government-work
diagram:
  summary: "Watch for infection in intensive care and decide when to consider sampling the airways."
  topic: Infections
  status: draft
  drafted: 2026-12-30
  conditions: [{ name: "Drowning" }, { name: "Pneumonia" }]
  specialties: [Intensive care, Infectious diseases, Pulmonology]
  systems: [Respiratory system]
  stages: [Diagnosis]
  patients: [Adults]
  boxes:
    start: [jts-drowning-2025/p14-pneumonia]
    signs: [jts-drowning-2025/p14-pneumonia]
    concern: [jts-drowning-2025/p14-pneumonia, jts-drowning-2025/p14-cultures]
    watch: [jts-drowning-2025/p14-cultures, jts-drowning-2025/p14-pneumonia]
    scope: [jts-drowning-2025/p14-bronchoscopy]
columns:
  - kind: text
    id: tx
    title: Diagram
    items:
      - { id: body, body: true, title: "When to investigate pneumonia after drowning" }
  - { kind: evidence, id: ev, title: Recommendations }
  - kind: anatomy
    id: an
    title: Anatomy
    items:
      - { id: lungs, label: Lungs, select: ['TA98PULMONARY:male:whole'], view: front }
links:
  - { from: 'box:start', to: lungs, type: shown-on-body }
---

```mermaid
flowchart TD
  start["Adult in intensive care<br/>after drowning"] --> signs["Watch for fever, high white cell count,<br/>new infiltrates or worse breathing"]
  signs --> concern{"Specific concern<br/>for infection?"}
  concern -->|no| watch["Keep monitoring without<br/>routine cultures"]
  concern -->|yes| scope["Consider bronchoscopy for cultures<br/>or to remove aspirated material"]
```

Point at a box to see its supporting recommendation.

A new infiltrate can raise concern for pneumonia. This pathway covers sampling and removal of a possible source of infection. It does not address antibiotic selection.
