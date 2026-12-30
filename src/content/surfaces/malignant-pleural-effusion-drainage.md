---
title: "Drainage options for malignant pleural effusion"
license: nci-text
diagram:
  summary: "Use symptom relief after drainage, recurrence and patient goals to discuss longer-term options."
  topic: Cancer
  status: draft
  drafted: 2026-12-30
  conditions: [{ name: "Malignant pleural effusion" }]
  specialties: [Oncology, Pulmonology, Palliative care]
  systems: [Respiratory system]
  stages: [Treatment]
  patients: [Adults]
  boxes:
    start: [nci-cardiopulmonary-hp/pleural-goals]
    trial: [nci-cardiopulmonary-hp/pleural-trial]
    response: [nci-cardiopulmonary-hp/pleural-return]
    repeat: [nci-cardiopulmonary-hp/pleural-return]
    catheter: [nci-cardiopulmonary-hp/pleural-options]
    pleuro: [nci-cardiopulmonary-hp/pleural-options]
columns:
  - kind: text
    id: tx
    title: Diagram
    items:
      - { id: body, body: true, title: "Drainage options for malignant pleural effusion" }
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
  start["Symptomatic malignant pleural effusion<br/>Review function, prognosis and goals"] --> trial["Consider thoracentesis for relief<br/>or to assess its benefit"]
  trial --> response{"Did breathing improve?"}
  response -->|yes| repeat{"Symptomatic fluid<br/>returns?"}
  repeat -->|yes| catheter["Discuss an indwelling catheter,<br/>including for trapped lung"]
  repeat -->|yes, suitable candidate| pleuro["Consider pleurodesis"]
```

Point at a box to see its supporting recommendation.

Review catheter suitability carefully if survival is short or the patient has pleural infection, multiple loculations or chylothorax. For initial classification see [fluid around the lung](../fluid-around-the-lung/).
