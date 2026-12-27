---
title: 'Psoriasis: when to use systemic treatment'
license: cc-by-4.0
diagram:
  summary: 'Severity, the first systemic medicine and the goals.'
  topic: Skin and allergy
  status: draft
  drafted: 2026-12-27
  conditions: [{ name: 'Psoriasis' }]
  specialties: [Dermatology]
  systems: [Skin]
  stages: [Treatment]
  patients: [Adults]
  boxes:
    start: none
    mild: [psoriasis-s3-2025/mild, psoriasis-s3-2025/upg]
    top: [psoriasis-s3-2025/mild]
    part: [psoriasis-s3-2025/part]
    bio: [psoriasis-s3-2025/part]
    sys: [psoriasis-s3-2025/sys, psoriasis-s3-2025/choose]
    goal: [psoriasis-s3-2025/goal]
    keep: [psoriasis-s3-2025/goal]
    change: [psoriasis-s3-2025/goal, psoriasis-s3-2025/choose]
columns:
  - kind: text
    id: tx
    title: Diagram
    items:
      - { id: body, body: true, title: 'Psoriasis: when to use systemic treatment' }
  - { kind: evidence, id: ev, title: Recommendations }
links: []
---

```mermaid
flowchart TD
  start["Plaque psoriasis"] --> mild{"Mild, and no<br/>special areas?"}
  mild -->|yes| top["Topical treatment<br/>may be enough"]
  mild -->|no| part{"Particularly severe or<br/>worsening fast?"}
  part -->|yes| bio["First-line biologic or<br/>deucravacitinib"]
  part -->|no| sys["Systemic treatment chosen by<br/>effect, safety and<br/>other illness"]
  bio --> goal{"At least 75% better<br/>after induction?"}
  sys --> goal
  goal -->|yes| keep["Continue; aim for<br/>90% or clear skin"]
  goal -->|no| change["Change the<br/>treatment"]
```

Point at a box to see the recommendation behind it.

PASI measures how much skin is affected and how badly; DLQI measures quality of life.
