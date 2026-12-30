---
title: "Sleep disruption during cancer care"
license: nci-text
diagram:
  summary: "Address symptoms and interruptions on the ward and consider behavioural treatment for insomnia."
  topic: Cancer
  status: draft
  drafted: 2026-12-30
  conditions: [{ name: "Insomnia" }]
  specialties: [Oncology, Psychology]
  systems: [Nervous system]
  stages: [Treatment]
  patients: [Adults]
  boxes:
    start: [nci-sleep-disorders-hp/causes]
    symptoms: [nci-sleep-disorders-hp/causes]
    control: [nci-sleep-disorders-hp/causes]
    hospital: [nci-sleep-disorders-hp/ward]
    ward: [nci-sleep-disorders-hp/ward]
    behaviour: [nci-sleep-disorders-hp/therapy]
columns:
  - kind: text
    id: tx
    title: Diagram
    items:
      - { id: body, body: true, title: "Sleep disruption during cancer care" }
  - { kind: evidence, id: ev, title: Recommendations }
links: []
---

```mermaid
flowchart TD
  start["Difficulty falling or staying asleep<br/>during cancer care"] --> symptoms{"Cancer or treatment symptoms<br/>disturbing sleep?"}
  symptoms -->|yes| control["Treat the contributing symptoms"]
  symptoms -->|no| hospital{"In hospital?"}
  control --> hospital
  hospital -->|yes| ward["Reduce noise and light<br/>Group care tasks when possible"]
  hospital -->|no| behaviour["Consider cognitive behavioural<br/>therapy for insomnia"]
  ward -->|ongoing insomnia| behaviour
```

Point at a box to see its supporting recommendation.

Behavioural treatment can address excessive worry about sleep as well as bedtime habits. Evidence in survivors comes mainly from studies in women treated for breast cancer.
