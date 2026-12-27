---
title: 'Contact with hepatitis A'
license: ogl-3.0
diagram:
  summary: 'Vaccine, immunoglobulin or nothing.'
  topic: Digestive system
  status: draft
  drafted: 2026-12-27
  conditions: [{ name: 'Hepatitis A' }]
  specialties: [Infectious diseases, General practice, Public health]
  systems: [Digestive system]
  stages: [Prevention]
  patients: [Adults, Children]
  boxes:
    start: [ukhsa-hepa-2024/con, ukhsa-hepa-2024/exc]
    imm: [ukhsa-hepa-2024/imm]
    no: [ukhsa-hepa-2024/imm]
    time: [ukhsa-hepa-2024/vac, ukhsa-hepa-2024/late]
    late: [ukhsa-hepa-2024/late]
    risk: [ukhsa-hepa-2024/ig]
    both: [ukhsa-hepa-2024/ig]
    vac: [ukhsa-hepa-2024/vac]
columns:
  - kind: text
    id: tx
    title: Diagram
    items:
      - { id: body, body: true, title: 'Contact with hepatitis A' }
  - { kind: evidence, id: ev, title: Recommendations }
  - kind: anatomy
    id: an
    title: Anatomy
    items:
      - { id: liver, label: Liver, latin: 'hepar', select: ['ZA:Liver'], view: front }
links:
  - { from: 'box:start', to: liver, type: shown-on-body }
---

```mermaid
flowchart TD
  start["Close contact<br/>with hepatitis A"] --> imm{"Already immune?"}
  imm -->|yes| no["Nothing needed"]
  imm -->|no| time{"Within 14 days?"}
  time -->|no| late["Vaccine for the household<br/>up to 8 weeks"]
  time -->|yes| risk{"60 or over, liver disease,<br/>or weak immune system?"}
  risk -->|no| vac["Vaccine now, again after<br/>6–12 months"]
  risk -->|yes| both["Vaccine and<br/>immunoglobulin"]
```

Point at a box to see the recommendation behind it.

The ill person stays away from work, school or nursery until 7 days after jaundice starts. Infants under 12 months are decided one by one.
