---
title: "When local retinal screening is unavailable after preterm birth"
license: cc-by-4.0
diagram:
  summary: "Check access to binocular indirect ophthalmoscopy and the essentials for a specialist telemedicine service."
  topic: Pregnancy and newborn
  status: draft
  drafted: 2026-12-30
  conditions: [{ name: "Retinopathy of prematurity" }]
  specialties: [Ophthalmology, Neonatology]
  systems: [Sense organs]
  stages: [Screening]
  patients: [Newborns]
  boxes:
    start: [ar-preterm-retinopathy-2024/tele]
    local: [ar-preterm-retinopathy-2024/tele]
    remote: [ar-preterm-retinopathy-2024/tele]
    expert: [ar-preterm-retinopathy-2024/safeguards]
    safe: [ar-preterm-retinopathy-2024/safeguards]
columns:
  - kind: text
    id: tx
    title: Diagram
    items:
      - { id: body, body: true, title: "When local retinal screening is unavailable after preterm birth" }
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
  start{"High-risk preterm infant<br/>Is binocular indirect<br/>ophthalmoscopy accessible?"}
  start -->|yes| local["Use the available eye examination"]
  start -->|no| remote["Consider telemedicine<br/>to detect retinopathy"]
  remote --> expert["Involve specialist ophthalmology<br/>and apply quality standards"]
  expert --> safe["Secure clinical information<br/>throughout referral and feedback"]
```

Point at a box to see its supporting recommendation.

This covers the route to screening in Argentina. Eligibility and timing require a separate neonatal eye screening protocol.
