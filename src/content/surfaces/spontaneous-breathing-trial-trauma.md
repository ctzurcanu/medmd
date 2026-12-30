---
title: "Readiness for a spontaneous breathing trial after trauma"
license: us-government-work
diagram:
  summary: "Check daily for improvement, adequate oxygenation and spontaneous effort before a protocolled breathing trial."
  topic: Emergencies and surgery
  status: draft
  drafted: 2026-12-30
  conditions: [{ name: "Respiratory failure" }, { name: "Ventilator-associated pneumonia" }]
  specialties: [Intensive care]
  systems: [Respiratory system]
  stages: [Treatment, Follow-up]
  patients: [Adults]
  boxes:
    start: [jts-ventilator-pneumonia-2020/p4-daily, jts-ventilator-pneumonia-2020/p4-oxygen]
    reassess: [jts-ventilator-pneumonia-2020/p4-daily, jts-ventilator-pneumonia-2020/p4-trial]
    better: [jts-ventilator-pneumonia-2020/p4-effort]
    oxygen: [jts-ventilator-pneumonia-2020/p4-oxygen]
    stable: [jts-ventilator-pneumonia-2020/p4-stable]
    trial: [jts-ventilator-pneumonia-2020/p4-trial]
columns:
  - kind: text
    id: tx
    title: Diagram
    items:
      - { id: body, body: true, title: "Readiness for a spontaneous breathing trial after trauma" }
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
  start["Daily review on FiO₂ up to 50%<br/>and PEEP up to 8 cmH₂O"] --> better{"Cause improving and<br/>able to initiate a breath?"}
  better -->|yes| oxygen{"PaO₂/FiO₂ at least 150<br/>or SpO₂ at least 90%?"}
  oxygen -->|yes| stable{"pH above 7.25 and stable<br/>on little or no vasopressor?"}
  stable -->|yes| trial["Proceed to a protocolled<br/>spontaneous breathing trial"]
  better -->|no| reassess["Criteria unmet<br/>Reassess daily"]
  oxygen -->|no| reassess
  stable -->|no| reassess
```

Point at a box to see its supporting recommendation.

This screen is limited to the ventilator settings shown. It determines readiness for a trial. The team must separately assess whether the airway tube can be removed.
