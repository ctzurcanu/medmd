---
title: "Recognising swimming-induced pulmonary oedema"
license: us-government-work
diagram:
  summary: "Consider timing, oxygen levels and imaging alongside water aspiration and infection."
  topic: Lungs and breathing
  status: draft
  drafted: 2026-12-30
  conditions: [{ name: "Swimming-induced pulmonary oedema" }]
  specialties: [Emergency medicine, Pulmonology]
  systems: [Respiratory system]
  stages: [Diagnosis]
  patients: [Adults]
  boxes:
    start: [jts-drowning-2025/p15-onset]
    image: [jts-drowning-2025/p15-imaging]
    xray: [jts-drowning-2025/p15-imaging]
    ultrasound: [jts-drowning-2025/p15-imaging]
    alternative: [jts-drowning-2025/p15-imaging, jts-drowning-2025/p15-alternatives]
    other: [jts-drowning-2025/p15-alternatives]
    sipe: [jts-drowning-2025/p15-onset, jts-drowning-2025/p15-imaging, jts-drowning-2025/p15-alternatives]
columns:
  - kind: text
    id: tx
    title: Diagram
    items:
      - { id: body, body: true, title: "Recognising swimming-induced pulmonary oedema" }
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
  start["Cough or breathlessness with hypoxaemia<br/>during or just after strenuous swimming"] --> image{"Chest X-ray<br/>available?"}
  image -->|yes| xray["Look for pulmonary oedema<br/>on the X-ray"]
  image -->|no| ultrasound["B-lines on lung ultrasound<br/>can support the diagnosis"]
  xray --> alternative{"Imaging suggests oedema,<br/>with infection and aspiration<br/>less likely?"}
  ultrasound --> alternative
  alternative -->|yes| sipe["Consider swimming-induced<br/>pulmonary oedema"]
  alternative -->|no or unclear| other["Keep other causes in the differential,<br/>including infection and water aspiration"]
```

Point at a box to see its supporting recommendation.

The swimmer may cough up blood or pink froth. This pathway covers diagnostic clues during clinical assessment. It does not cover emergency respiratory support.
