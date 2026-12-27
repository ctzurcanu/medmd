---
title: 'Pneumonia in adults'
license: za-ndoh
diagram:
  summary: 'CURB-65 and the right antibiotic.'
  topic: Lungs and breathing
  status: draft
  drafted: 2026-12-27
  conditions: [{ name: 'Community-acquired pneumonia' }]
  specialties: [Pulmonology, General practice, Emergency medicine]
  systems: [Respiratory system]
  stages: [Treatment]
  patients: [Adults]
  boxes:
    start: [za-resp/c1, za-resp/c5]
    sev: [za-resp/c1]
    hos: [za-resp/c4]
    old: [za-resp/c3]
    cla: [za-resp/c3]
    amo: [za-resp/c2]
    rev: none
columns:
  - kind: text
    id: tx
    title: Diagram
    items:
      - { id: body, body: true, title: 'Pneumonia in adults' }
  - { kind: evidence, id: ev, title: Recommendations }
  - kind: anatomy
    id: an
    title: Anatomy
    items:
      - { id: lungs, label: Lungs, latin: 'pulmones', select: ['TA98PULMONARY:male:whole'], view: front }
links:
  - { from: 'box:start', to: lungs, type: shown-on-body }
---

```mermaid
flowchart TD
  start["Fever, cough, shadow on X-ray:<br/>count CURB-65"] --> sev{"3 points<br/>or more?"}
  sev -->|yes| hos["Ceftriaxone and<br/>azithromycin; high care"]
  sev -->|no| old{"Over 65 or<br/>other illness?"}
  old -->|yes| cla["Ceftriaxone, then amoxicillin/<br/>clavulanic acid, 5 days"]
  old -->|no| amo["Amoxicillin,<br/>5 days"]
  hos --> rev["Not better after 2–3 days: fluid,<br/>tuberculosis, HIV"]
  cla --> rev
  amo --> rev
```

Point at a box to see the recommendation behind it.

One point each for confusion, urea above 7 mmol/l, 30 breaths a minute, low blood pressure and age 65. The guideline is for patients in hospital.
