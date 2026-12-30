---
title: "Laser or anti-VEGF treatment for severe retinopathy of prematurity"
license: cc-by-4.0
diagram:
  summary: "Use the retinal zone, aggressive disease and suitability for laser to guide specialist treatment choice."
  topic: Pregnancy and newborn
  status: draft
  drafted: 2026-12-30
  conditions: [{ name: "Retinopathy of prematurity" }]
  specialties: [Ophthalmology, Neonatology]
  systems: [Sense organs]
  stages: [Treatment]
  patients: [Newborns]
  boxes:
    start: [ar-preterm-retinopathy-2024/posterior, ar-preterm-retinopathy-2024/laser]
    aggressive: [ar-preterm-retinopathy-2024/posterior, ar-preterm-retinopathy-2024/laser]
    prefer: [ar-preterm-retinopathy-2024/posterior]
    zone: [ar-preterm-retinopathy-2024/laser]
    eligible: [ar-preterm-retinopathy-2024/laser, ar-preterm-retinopathy-2024/alternative, ar-preterm-retinopathy-2024/access]
    use: [ar-preterm-retinopathy-2024/laser]
    alternative: [ar-preterm-retinopathy-2024/alternative]
    access: [ar-preterm-retinopathy-2024/access]
    refer: [ar-preterm-retinopathy-2024/access]
columns:
  - kind: text
    id: tx
    title: Diagram
    items:
      - { id: body, body: true, title: "Laser or anti-VEGF treatment for severe retinopathy of prematurity" }
  - { kind: evidence, id: ev, title: Recommendations }
  - kind: anatomy
    id: an
    title: Anatomy
    items:
      - { id: eyes, label: Eyes, select: ['LOCAL:bilateral-eyes'], view: front }
links:
  - { from: 'box:start', to: eyes, type: shown-on-body }
---

```mermaid
flowchart TD
  start["Specialist has confirmed severe<br/>retinopathy requiring treatment"] --> aggressive{"Aggressive disease, qualifying<br/>zone I disease or posterior zone II?"}
  aggressive -->|yes| prefer["Favour anti-VEGF therapy"]
  aggressive -->|other zone II| zone["Favour laser photocoagulation"]
  zone --> eligible{"Clinically able to<br/>receive laser?"}
  eligible -->|no| alternative["Consider anti-VEGF therapy"]
  eligible -->|yes| access{"Laser available locally?"}
  access -->|no| refer["Refer for laser access"]
  access -->|yes| use["Use laser"]
```

Point at a box to see its supporting recommendation.

Argentina’s zone I group includes stages 1 and 2 with plus disease and stage 3 with or without plus disease. Poor dilation, obscured ocular media or a clinical condition preventing laser may change the choice.
