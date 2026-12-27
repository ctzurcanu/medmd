---
title: 'Pulmonary embolism: who can be treated at home'
license: cc-by-nc-4.0
diagram:
  summary: 'Risk score, exclusion criteria and follow-up.'
  topic: Lungs and breathing
  status: draft
  drafted: 2026-12-27
  conditions: [{ name: 'Pulmonary embolism' }]
  specialties: [Emergency medicine, Respiratory medicine]
  systems: [Respiratory system, Cardiovascular system]
  stages: [Treatment, Follow-up]
  patients: [Adults]
  boxes:
    start: [bts-pe-outpatient-2018/same, bts-pe-outpatient-2018/strat]
    low: [bts-pe-outpatient-2018/low]
    adm: [bts-pe-outpatient-2018/early]
    ex: [bts-pe-outpatient-2018/excl]
    rv: [bts-pe-outpatient-2018/rv]
    mark: [bts-pe-outpatient-2018/rv]
    home: [bts-pe-outpatient-2018/drug, bts-pe-outpatient-2018/sen]
    info: [bts-pe-outpatient-2018/info]
    fu: [bts-pe-outpatient-2018/fu]
columns:
  - kind: text
    id: tx
    title: Diagram
    items:
      - { id: body, body: true, title: 'Pulmonary embolism: who can be treated at home' }
  - { kind: evidence, id: ev, title: Recommendations }
  - kind: anatomy
    id: an
    title: Anatomy
    items:
      - { id: lungs, label: Lungs, latin: 'pulmones', select: ['TA98PULMONARY:male:whole'], view: front }
      - { id: heart, label: Heart, latin: 'cor', select: ['TA98HEART:male:whole'] }
links:
  - { from: 'box:start', to: lungs, type: shown-on-body }
  - { from: 'box:rv', to: heart, type: shown-on-body }
---

```mermaid
flowchart TD
  start["Pulmonary embolism confirmed:<br/>use a risk score"] --> low{"Low risk by PESI,<br/>sPESI or Hestia?"}
  low -->|no| adm["Admit; early discharge when<br/>risk becomes low"]
  low -->|yes| ex{"Any reason to<br/>exclude?"}
  ex -->|yes| adm
  ex -->|no| rv{"Right ventricle<br/>dilated on scan?"}
  rv -->|yes| mark["Consider cardiac<br/>blood markers"]
  mark -->|raised| adm
  mark -->|normal| home
  rv -->|no| home["Home with an anticoagulant,<br/>after senior review"]
  home --> info["Written information and<br/>a contact number"]
  info --> fu["Review in the<br/>first week"]
```

Point at a box to see the recommendation behind it.

The guideline dates from 2018. Pregnancy and other groups need their own assessment.
