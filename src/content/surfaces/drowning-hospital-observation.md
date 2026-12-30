---
title: "Hospital observation after drowning"
license: us-government-work
diagram:
  summary: "Choose the level of care after resuscitation using the drowning grade and clinical findings."
  topic: Emergencies and surgery
  status: draft
  drafted: 2026-12-30
  conditions: [{ name: "Drowning" }]
  specialties: [Emergency medicine, Intensive care]
  systems: [Respiratory system]
  stages: [Diagnosis, Treatment]
  patients: [Adults]
  boxes:
    start: [jts-drowning-2025/p7-transfer]
    hospital: [jts-drowning-2025/p7-transfer]
    survey: [jts-drowning-2025/p9-assess]
    grade: [jts-drowning-2025/p10-observe, jts-drowning-2025/p10-icu]
    icu: [jts-drowning-2025/p10-icu]
    observe: [jts-drowning-2025/p10-observe]
columns:
  - kind: text
    id: tx
    title: Diagram
    items:
      - { id: body, body: true, title: "Hospital observation after drowning" }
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
  start["Drowning that required resuscitation,<br/>even rescue breaths alone"] --> hospital["Transfer to hospital even if<br/>the patient now appears well"]
  hospital --> survey["Support airway, breathing and circulation<br/>and check for other injuries"]
  survey --> grade{"Once stable, what is<br/>the drowning grade?"}
  grade -->|3 to 6| icu["Admit to intensive care"]
  grade -->|2 or below| observe["Consider 4–6 hours of observation<br/>in the emergency department or ward"]
```

Point at a box to see its supporting recommendation.

The Joint Trauma System uses a severity grade to guide placement. Unresponsiveness, substantial pulmonary oedema, respiratory failure or shock call for intensive care. This pathway ends before the discharge decision.
