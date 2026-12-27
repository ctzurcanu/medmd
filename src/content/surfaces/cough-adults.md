---
title: 'Cough in adults'
license: cc-by-nc-4.0
diagram:
  summary: 'Short cough needs few tests; a long one a step by step search.'
  topic: Lungs and breathing
  status: draft
  drafted: 2026-12-27
  conditions: [{ name: 'Cough' }]
  specialties: [General practice, Respiratory medicine]
  systems: [Respiratory system]
  stages: [Diagnosis, Treatment]
  patients: [Adults]
  boxes:
    start: [dgp-cough-2025/cls, dgp-cough-2025/red]
    urg: [dgp-cough-2025/red]
    dur: [dgp-cough-2025/cls]
    ac: [dgp-cough-2025/ac]
    ace: [dgp-cough-2025/ace]
    basic: [dgp-cough-2025/basic]
    found: none
    treat: [dgp-cough-2025/asth, dgp-cough-2025/ref]
    more: [dgp-cough-2025/more]
    rcc: [dgp-cough-2025/rcc]
columns:
  - kind: text
    id: tx
    title: Diagram
    items:
      - { id: body, body: true, title: 'Cough in adults' }
  - { kind: evidence, id: ev, title: Recommendations }
  - kind: anatomy
    id: an
    title: Anatomy
    items:
      - { id: lungs, label: Lungs, latin: 'pulmones', select: ['TA98PULMONARY:male:whole'], view: front }
      - { id: trachea, label: Windpipe, latin: 'trachea', select: ['LOCAL:male:trachea'], view: front }
links:
  - { from: 'box:basic', to: lungs, type: shown-on-body }
  - { from: 'box:start', to: trachea, type: shown-on-body }
---

```mermaid
flowchart TD
  start{"Blood, high fever, breathless,<br/>tumour suspected?"} -->|yes| urg["Urgent assessment"]
  start -->|no| dur{"Longer than<br/>8 weeks?"}
  dur -->|no| ac["History and examination; generally<br/>no antibiotics"]
  dur -->|yes| ace["Replace an ACE inhibitor;<br/>check medicines"]
  ace --> basic["Chest X-ray and<br/>lung function"]
  basic --> found{"Cause<br/>found?"}
  found -->|yes| treat["Treat it: asthma, reflux with<br/>symptoms, nose, lungs"]
  found -->|no| more["ENT, CT, bronchoscopy<br/>as indicated"]
  more -->|still no cause| rcc["Cough as its own disease: physiotherapy,<br/>speech therapy, medicines"]
```

Point at a box to see the recommendation behind it.

Subacute cough lasts 3 to 8 weeks. Post-viral cough usually settles by itself.
