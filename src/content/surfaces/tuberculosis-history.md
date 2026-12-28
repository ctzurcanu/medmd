---
title: 'Could it be tuberculosis? What to ask'
license: cdc-public-domain
diagram:
  summary: 'Weeks of cough, sweats, weight, contact.'
  topic: Infections
  anamnesis: Asking about a symptom
  status: draft
  drafted: 2026-12-28
  conditions: [{ name: 'Tuberculosis' }]
  specialties: [Infectious diseases, Pulmonology]
  systems: [Respiratory system]
  stages: [Diagnosis]
  patients: [Adults, Children]
  boxes:
    start: [cdc-tb-dx-2025/sym]
    iso: none
    exp: [cdc-tb-dx-2025/exp]
    old: [cdc-tb-dx-2025/exp]
    risk: [cdc-tb-dx-2025/risk]
    sus: none
    full: [cdc-tb-dx-2025/full, cdc-tb-dx-2025/hiv, cdc-tb-dx-2025/rep]
    low: none
columns:
  - kind: text
    id: tx
    title: Diagram
    items:
      - { id: body, body: true, title: 'Could it be tuberculosis? What to ask' }
  - { kind: evidence, id: ev, title: Recommendations }
  - kind: anatomy
    id: an
    title: Anatomy
    items:
      - { id: lungs, label: Lungs, latin: 'pulmones', select: ['TA98PULMONARY:male:whole'], view: front }
links:
  - { from: 'box:full', to: lungs, type: shown-on-body }
---

```mermaid
flowchart TD
  start["Cough of 3 weeks or more, blood, fever,<br/>night sweats, weight loss: since when?"] --> iso["Mask and a separate<br/>room meanwhile"]
  iso --> exp["Contact with tuberculosis? Born, lived or<br/>worked where it is common?"]
  exp --> old["Earlier tuberculosis: treated with<br/>what, how long, finished?"]
  old --> risk["HIV, diabetes, medicines that<br/>weaken immunity, prison, shelter?"]
  risk --> sus{"Suspicion?"}
  sus -->|yes| full["X-ray, sputum, HIV test;<br/>report to the authority"]
  sus -->|no| low["Look for another cause;<br/>come back if it lasts"]
```

Point at a box to see the recommendation behind it.

The length of the cough, the mask, and the places by name are general knowledge.
