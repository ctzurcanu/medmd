---
title: "Screening before a late preterm infant goes home"
license: cc-by-4.0
diagram:
  summary: "Check for prior echocardiography, plan screening for congenital heart disease and review national screening and vaccine requirements."
  topic: Pregnancy and newborn
  status: draft
  drafted: 2026-12-30
  conditions: [{ name: "Preterm birth" }, { name: "Congenital heart disease" }]
  specialties: [Neonatology, Paediatrics]
  systems: [Cardiovascular system, Whole body]
  stages: [Screening, Prevention]
  patients: [Newborns]
  boxes:
    start: [ar-preterm-follow-up-2023/r10, ar-preterm-follow-up-2023/r11, ar-preterm-follow-up-2023/r12]
    metabolic: [ar-preterm-follow-up-2023/r10]
    echo: [ar-preterm-follow-up-2023/r11]
    already: [ar-preterm-follow-up-2023/r11]
    screen: [ar-preterm-follow-up-2023/r11]
    vaccines: [ar-preterm-follow-up-2023/r12]
columns:
  - kind: text
    id: tx
    title: Diagram
    items:
      - { id: body, body: true, title: "Screening before a late preterm infant goes home" }
  - { kind: evidence, id: ev, title: Recommendations }
  - kind: anatomy
    id: an
    title: Anatomy
    items:
      - { id: heart, label: Heart, select: ['TA98HEART:male:whole'], view: front }
links:
  - { from: 'box:echo', to: heart, type: shown-on-body }
---

```mermaid
flowchart TD
  start["Late preterm infant<br/>before discharge"] --> metabolic["Check endocrine and<br/>metabolic screening"]
  start --> echo{"Heart already assessed<br/>with echocardiography?"}
  echo -->|yes| already["Prior echo meets the exception<br/>to this screening step"]
  echo -->|no| screen["After 24 hours, near discharge<br/>Check vital signs, examine fully<br/>and perform pulse oximetry"]
  start --> vaccines["If clinically well enough, vaccinate<br/>according to chronological age"]
```

Point at a box to see its supporting recommendation.

These parallel checks reflect Argentina’s national programmes. The echo exception applies to routine screening only.
