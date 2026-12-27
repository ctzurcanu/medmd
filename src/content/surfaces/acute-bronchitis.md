---
title: "Acute bronchitis in adults: ruling out pneumonia"
license: cdc-public-domain
diagram:
  summary: "Four signs that point to pneumonia, and why antibiotics are not used otherwise."
  topic: Infections
  status: draft
  drafted: 2026-12-27
  conditions: [{ name: Bronchitis }, { name: Pneumonia }]
  specialties: [General practice, Pulmonology]
  systems: [Respiratory system]
  stages: [Diagnosis, Treatment]
  patients: [Adults]
  boxes:
    start: none
    signs: [cdc-outpatient-2024/bronchitis]
    pneu: [cdc-outpatient-2024/bronchitis]
    none: [cdc-outpatient-2024/bronchitis-treat]
    sym: [cdc-outpatient-2024/bronchitis-treat]
columns:
  - kind: text
    id: tx
    title: Diagram
    items:
      - { id: body, body: true, title: "Acute bronchitis in adults: ruling out pneumonia" }
  - { kind: evidence, id: ev, title: Recommendations }
  - kind: anatomy
    id: an
    title: Anatomy
    items:
      - { id: lungs, label: "Lungs", latin: "pulmones", select: ["TA98PULMONARY:male:whole"], view: front }
links:
  - { from: 'box:signs', to: lungs, type: shown-on-body }
---

```mermaid
flowchart TD
  start["Adult with acute cough"]
  signs{"Pulse 100, breathing 24, or 38 °C or more, or signs in the lungs?"}
  pneu(["Evaluate for pneumonia"])
  none["Acute bronchitis: no routine antibiotic, however long the cough"]
  sym(["Medicines for symptoms, if wanted"])
  start --> signs
  signs -->|"yes"| pneu
  signs -->|"no"| none
  none --> sym
```
