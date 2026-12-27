---
title: 'Newborn at risk of early sepsis'
license: cc-by-4.0
diagram:
  summary: 'When to watch, when to treat, and when to stop.'
  topic: Pregnancy and newborn
  status: draft
  drafted: 2026-12-27
  conditions: [{ name: 'Neonatal sepsis' }]
  specialties: [Neonatology, Paediatrics]
  systems: [Immune system]
  stages: [Diagnosis, Treatment]
  patients: [Newborns]
  boxes:
    start: none
    signs: [ch-neonatal-sepsis-2024/none, ch-neonatal-sepsis-2024/resp]
    watch: [ch-neonatal-sepsis-2024/serial, ch-neonatal-sepsis-2024/none]
    shock: [ch-neonatal-sepsis-2024/shock]
    now: [ch-neonatal-sepsis-2024/shock, ch-neonatal-sepsis-2024/amox]
    cult: [ch-neonatal-sepsis-2024/cult, ch-neonatal-sepsis-2024/amox]
    neg: [ch-neonatal-sepsis-2024/stop]
    stop: [ch-neonatal-sepsis-2024/stop]
    go: none
columns:
  - kind: text
    id: tx
    title: Diagram
    items:
      - { id: body, body: true, title: 'Newborn at risk of early sepsis' }
  - { kind: evidence, id: ev, title: Recommendations }
  - kind: anatomy
    id: an
    title: Anatomy
    items:
      - { id: lungs, label: Lungs, latin: 'pulmones', select: ['TA98PULMONARY:male:whole'], view: front }
links:
  - { from: 'box:signs', to: lungs, type: shown-on-body }
---

```mermaid
flowchart TD
  start["Newborn in the<br/>first days of life"] --> signs{"Signs of infection?"}
  signs -->|none, but risk factors| watch["No antibiotics; vital signs<br/>every 4 hours for 48 hours"]
  watch -->|signs appear| shock
  signs -->|yes| shock{"Septic shock?"}
  shock -->|yes| now["Antibiotics<br/>immediately"]
  shock -->|no| cult["Blood culture of 1 ml or more,<br/>then amoxicillin with<br/>an aminoglycoside"]
  now --> neg{"Culture negative at<br/>24 to 36 hours?"}
  cult --> neg
  neg -->|yes, and low probability| stop["Stop antibiotics"]
  neg -->|no| go["Continue"]
```

Point at a box to see the recommendation behind it.

Written for Switzerland; antibiotic choices differ between countries. Isolated fast breathing after a planned caesarean may not need antibiotics.
