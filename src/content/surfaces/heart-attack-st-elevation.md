---
title: 'Heart attack with ST elevation'
license: za-ndoh
diagram:
  summary: 'Reopen the artery fast.'
  topic: Heart and circulation
  status: draft
  drafted: 2026-12-27
  conditions: [{ name: 'Myocardial infarction' }]
  specialties: [Cardiology, Emergency medicine]
  systems: [Cardiovascular system]
  stages: [Treatment]
  patients: [Adults]
  boxes:
    start: [za-cardio/st1, za-cardio/st3]
    pci: none
    cath: none
    lys: [za-cardio/st2]
    ok: [za-cardio/st4]
    ref: [za-cardio/st4]
    st: [za-cardio/st5]
columns:
  - kind: text
    id: tx
    title: Diagram
    items:
      - { id: body, body: true, title: 'Heart attack with ST elevation' }
  - { kind: evidence, id: ev, title: Recommendations }
  - kind: anatomy
    id: an
    title: Anatomy
    items:
      - { id: heart, label: Heart, latin: 'cor', select: ['TA98HEART:male:whole'] }
links:
  - { from: 'box:start', to: heart, type: shown-on-body }
---

```mermaid
flowchart TD
  start["ST elevation on the ECG:<br/>aspirin, clopidogrel"] --> pci{"Catheter treatment<br/>quickly available?"}
  pci -->|yes| cath["Catheter treatment"]
  pci -->|no| lys["Clot-dissolving medicine<br/>by vein now"]
  lys --> ok{"Pain gone and<br/>ECG better?"}
  ok -->|no| ref["Transfer urgently<br/>to cardiology"]
  ok -->|yes| st["Beta-blocker, statin; enalapril<br/>if the heart is weak"]
  cath --> st
```

Point at a box to see the recommendation behind it.

The guideline is written for hospitals without catheter treatment; the first question is general knowledge. Oxygen is given only below 90% saturation or in shock. Clot-dissolving medicine has contraindications, such as recent stroke or bleeding.
