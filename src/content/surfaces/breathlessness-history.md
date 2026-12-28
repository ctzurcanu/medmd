---
title: 'Short of breath: what to ask'
license: cc-by-nc-sa-3.0-igo
diagram:
  summary: 'Each answer points to another cause.'
  topic: Lungs and breathing
  anamnesis: Asking about a symptom
  status: draft
  drafted: 2026-12-28
  conditions: [{ name: 'Dyspnea' }]
  specialties: [Emergency medicine, Pulmonology]
  systems: [Respiratory system, Cardiovascular system]
  stages: [Diagnosis]
  patients: [Adults, Children]
  boxes:
    start: none
    now: none
    fast: [who-bec-2018/choke, who-bec-2018/allg]
    slow: [who-bec-2018/exert, who-bec-2018/whz]
    c1: [who-bec-2018/choke, who-bec-2018/allg]
    c2: [who-bec-2018/trau]
    c3: [who-bec-2018/fev, who-bec-2018/tbca]
    c4: [who-bec-2018/exert]
    c5: [who-bec-2018/whz]
    c6: [who-bec-2018/dka, who-bec-2018/pest, who-bec-2018/opi]
    ex: none
columns:
  - kind: text
    id: tx
    title: Diagram
    items:
      - { id: body, body: true, title: 'Short of breath: what to ask' }
  - { kind: evidence, id: ev, title: Recommendations }
  - kind: anatomy
    id: an
    title: Anatomy
    items:
      - { id: lungs, label: Lungs, latin: 'pulmones', select: ['TA98PULMONARY:male:whole'], view: front }
      - { id: heart, label: Heart, latin: 'cor', select: ['TA98HEART:male:whole'] }
links:
  - { from: 'box:c3', to: lungs, type: shown-on-body }
  - { from: 'box:c5', to: lungs, type: shown-on-body }
  - { from: 'box:c4', to: heart, type: shown-on-body }
---

```mermaid
flowchart TD
  start["Short of<br/>breath"] --> now{"Blue, exhausted, cannot<br/>speak in sentences?"}
  now -->|yes| ex["Oxygen and help first,<br/>questions later"]
  now -->|no| fast{"Did it begin<br/>suddenly?"}
  fast -->|"while eating, sting, new medicine"| c1["Something stuck in the airway,<br/>or a severe allergy"]
  fast -->|after an injury| c2["Broken rib, air or blood around<br/>the lung, fluid around the heart"]
  fast -->|no| slow{"What else?"}
  slow -->|fever and cough| c3["Pneumonia; with tuberculosis or<br/>cancer also fluid in the chest"]
  slow -->|"worse on effort"| c4["Heart failure or<br/>heart attack"]
  slow -->|had wheezing before| c5["Asthma or<br/>COPD"]
  slow -->|"diabetes, pesticides, opioids"| c6["Ketoacidosis, poisoning<br/>or overdose"]
```

Point at a box to see the recommendation behind it.

The signs that come first are general knowledge. Several causes can be present together.
