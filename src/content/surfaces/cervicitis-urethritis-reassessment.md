---
title: "Cervicitis or urethritis that returns"
license: ogl-canada
diagram:
  summary: "Review the original treatment and possible reinfection, then look for missed causes and decide when to refer."
  topic: Sexual health
  status: draft
  drafted: 2026-12-30
  conditions: [{ name: "Cervicitis" }, { name: "Urethritis" }]
  specialties: ["Sexual health", "Gynaecology", "Urology"]
  systems: ["Reproductive system", "Urinary system"]
  stages: ["Follow-up"]
  patients: ["Adults", "Adolescents"]
  boxes:
    review: [phac-cervicitis-2026/cervix-review, phac-urethritis-2026/urethra-review]
    first: [phac-cervicitis-2026/cervix-review, phac-urethritis-2026/urethra-review]
    missed: [phac-cervicitis-2026/cervix-missed, phac-urethritis-2026/urethra-missed]
    site: [phac-cervicitis-2026/cervix-review, phac-urethritis-2026/urethra-review]
    cervix: [phac-cervicitis-2026/cervix-review]
    gyn: [phac-cervicitis-2026/cervix-referral]
    extra: [phac-urethritis-2026/urethra-missed]
    other: [phac-urethritis-2026/urethra-review]
    uro: [phac-urethritis-2026/urethra-referral]
columns:
  - kind: text
    id: tx
    title: Diagram
    items:
      - { id: body, body: true, title: "Cervicitis or urethritis that returns" }
  - { kind: evidence, id: ev, title: Recommendations }
  - kind: anatomy
    id: an
    title: Anatomy
    model: female-ta98
    items:
      - { id: cervix, label: "Cervix", select: ["TA98FEMALE:A09.1.03.010"], view: front }
      - { id: femaleurethra, label: "Urethra", select: ["LOCAL:female:urethra"], view: front }
links:
  - { from: 'box:cervix', to: cervix, type: shown-on-body }
  - { from: 'box:extra', to: femaleurethra, type: shown-on-body }
---

```mermaid
flowchart TD
  review["Persistent or recurrent inflammation"]
  first["Review adherence, initial regimen, reinfection and resistance"]
  missed["Consider M. genitalium testing if missed"]
  site{"Which syndrome?"}
  cervix["Reassess other infections and alternative causes"]
  gyn["Consider gynaecology if cause remains unclear"]
  extra["Consider repeat STI testing, trichomoniasis and herpes"]
  other["Consider urinary infection, irritation or stricture"]
  uro["Consider urology advice"]
  review --> first
  first --> missed
  missed --> site
  site -->|Cervicitis| cervix
  cervix --> gyn
  site -->|Urethritis| extra
  extra --> other
  other --> uro
```

This pathway is for recurrent or persistent inflammation after treatment. The infection identified determines whether a test of cure is needed. M. genitalium means Mycoplasma genitalium.
