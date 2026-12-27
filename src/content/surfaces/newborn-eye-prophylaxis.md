---
title: "Newborn eyes: preventing gonococcal infection"
license: uspstf
diagram:
  summary: "The eye ointment that every newborn receives."
  topic: Pregnancy and newborn
  status: draft
  drafted: 2026-12-27
  conditions: [{ name: Ophthalmia neonatorum }, { name: Gonorrhea }]
  specialties: [Paediatrics, Obstetrics, Ophthalmology]
  systems: [Sense organs]
  stages: [Prevention]
  patients: [Newborns]
  boxes:
    start: [uspstf-ocular-2019/give]
    ointment: [uspstf-ocular-2019/give, uspstf-ocular-2019/drug]
columns:
  - kind: text
    id: tx
    title: Diagram
    items:
      - { id: body, body: true, title: "Newborn eyes: preventing gonococcal infection" }
  - { kind: evidence, id: ev, title: Recommendations }
  - kind: anatomy
    id: an
    title: Anatomy
    items:
      - { id: eyes, label: "Eyes", latin: "bulbi oculi", select: ["LOCAL:bilateral-eyes"], view: front }
links:
  - { from: 'box:ointment', to: eyes, type: shown-on-body }
---

```mermaid
flowchart TD
  start["Newborn, of any gestational age"]
  ointment(["Erythromycin 0.5% eye ointment"])
  start --> ointment
```
