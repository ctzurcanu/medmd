---
title: 'Middle ear infection in children'
license: cc-by-4.0
diagram:
  summary: 'Wait or treat, and with what.'
  topic: Children and adolescents
  status: draft
  drafted: 2026-12-27
  conditions: [{ name: 'Acute otitis media' }]
  specialties: [Paediatrics, General practice]
  systems: [Sensory organs]
  stages: [Treatment]
  patients: [Children]
  boxes:
    start: none
    sev: [sip-otitis-2025/now]
    age: [sip-otitis-2025/wait, sip-otitis-2025/two]
    wait: [sip-otitis-2025/wait]
    bet: none
    fine: none
    amox: [sip-otitis-2025/amox, sip-otitis-2025/five, sip-otitis-2025/clav]
columns:
  - kind: text
    id: tx
    title: Diagram
    items:
      - { id: body, body: true, title: 'Middle ear infection in children' }
  - { kind: evidence, id: ev, title: Recommendations }
links: []
---

```mermaid
flowchart TD
  start["Acute otitis media:<br/>treat the pain"] --> sev{"Severe, ear discharge<br/>or other illness?"}
  sev -->|yes| amox["Amoxicillin 90 mg/kg a day<br/>for 5 days"]
  sev -->|no| age{"Over 6 months and review<br/>within 72 hours possible?"}
  age -->|no| amox
  age -->|yes| wait["Watchful waiting"]
  wait --> bet{"Better?"}
  bet -->|yes| fine["No antibiotic"]
  bet -->|no| amox
```

Point at a box to see the recommendation behind it.

Under 2 years with both ears affected, many guidelines treat at once. Amoxicillin with clavulanic acid is kept for likely resistant bacteria.
