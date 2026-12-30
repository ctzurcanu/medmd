---
title: "Hearing screening before discharge from neonatal intensive care"
license: cc-by-4.0
diagram:
  summary: "Plan follow-up for preterm infants who pass or do not pass their hearing screen."
  topic: Pregnancy and newborn
  status: draft
  drafted: 2026-12-30
  conditions: [{ name: "Preterm birth" }]
  specialties: [Neonatology, Audiology]
  systems: [Sense organs]
  stages: [Screening, Follow-up]
  patients: [Newborns]
  boxes:
    start: [ar-preterm-follow-up-2023/r26]
    method: [ar-preterm-follow-up-2023/r28]
    pass: [ar-preterm-follow-up-2023/r28]
    refer: [ar-preterm-follow-up-2023/r27]
    watch: [ar-preterm-follow-up-2023/r29]
columns:
  - kind: text
    id: tx
    title: Diagram
    items:
      - { id: body, body: true, title: "Hearing screening before discharge from neonatal intensive care" }
  - { kind: evidence, id: ev, title: Recommendations }
links: []
---

```mermaid
flowchart TD
  start["Stable preterm infant before<br/>neonatal intensive care discharge"] --> method["Automated auditory brainstem response<br/>plus otoacoustic emissions"]
  method --> pass{"Passed screening?"}
  pass -->|no| refer["Refer early for audiology<br/>and intervention services"]
  pass -->|yes| watch["Monitor hearing and<br/>language development"]
```

Point at a box to see its supporting recommendation.

Argentina recommends continued surveillance even after a pass because mild or progressive hearing loss can emerge later.
