---
title: 'Reflux disease in adults'
license: cc-by-nc-4.0
diagram:
  summary: 'How long to block acid, and at what dose.'
  topic: Digestive system
  status: draft
  drafted: 2026-12-27
  conditions: [{ name: 'Gastro-oesophageal reflux disease' }]
  specialties: [General practice, Gastroenterology]
  systems: [Digestive system]
  stages: [Treatment]
  patients: [Adults]
  boxes:
    start: none
    mild: [ksnm-gerd-2025/mild]
    sev: [ksnm-gerd-2025/sev]
    ok: none
    dem: [ksnm-gerd-2025/dem]
    cont: [ksnm-gerd-2025/cont]
    rev: none
    low: [ksnm-gerd-2025/low]
columns:
  - kind: text
    id: tx
    title: Diagram
    items:
      - { id: body, body: true, title: 'Reflux disease in adults' }
  - { kind: evidence, id: ev, title: Recommendations }
  - kind: anatomy
    id: an
    title: Anatomy
    items:
      - { id: gullet, label: Gullet, latin: 'oesophagus', select: ['ZA:Oesophagus'] }
      - { id: stomach, label: Stomach, latin: 'gaster', select: ['ZA:Stomach'] }
links:
  - { from: 'box:start', to: gullet, type: shown-on-body }
  - { from: 'box:mild', to: stomach, type: shown-on-body }
---

```mermaid
flowchart TD
  start{"Severe erosions<br/>at endoscopy?"} -->|no| mild["PPI or P-CAB once a day<br/>for 4 to 8 weeks"]
  start -->|yes| sev["PPI or P-CAB once a day<br/>for 8 weeks"]
  mild --> ok{"Symptoms<br/>controlled?"}
  ok -->|yes| dem["On demand"]
  ok -->|no| rev["Review the diagnosis<br/>and dose"]
  sev --> cont["Continue every day"]
  cont --> low["Lowest dose that keeps<br/>symptoms and healing"]
  dem --> low
```

Point at a box to see the recommendation behind it.

P-CAB is a newer kind of acid blocker, such as tegoprazan or vonoprazan; it is not available everywhere. Alarm signs need an endoscopy: see [dyspepsia](../dyspepsia/).
