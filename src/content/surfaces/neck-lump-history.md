---
title: 'A lump in the neck: what to ask'
license: cc-by-4.0
diagram:
  summary: 'Since when, does it grow, and what else?'
  topic: Brain and nerves
  anamnesis: Asking about a symptom
  status: draft
  drafted: 2026-12-28
  conditions: [{ name: 'Neck' }, { name: 'Lymphadenopathy' }]
  specialties: [Otorhinolaryngology, General practice, Oncology]
  systems: [Whole body]
  stages: [Diagnosis]
  patients: [Adults]
  boxes:
    air: [aku-ent-2026/nm1]
    since: [aku-ent-2026/nm1]
    warn: [aku-ent-2026/nm1, aku-ent-2026/nm2]
    risk_: [aku-ent-2026/nm2]
    tb: [aku-ent-2026/nm2]
    tbt: [aku-ent-2026/nm3]
    start: none
    em: none
    ent: none
    wait_: none
columns:
  - kind: text
    id: tx
    title: Diagram
    items:
      - { id: body, body: true, title: 'A lump in the neck: what to ask' }
  - { kind: evidence, id: ev, title: Recommendations }
links: []
---

```mermaid
flowchart TD
  start["A lump in<br/>the neck"] --> air{"Hard to breathe, or<br/>grows by the hour?"}
  air -->|yes| em["Emergency"]
  air -->|no| since["Since when? Growing? Painful?<br/>A cold or a sore tooth before?"]
  since --> risk_["Smoking, alcohol, earlier<br/>cancer or radiation?"]
  risk_ --> warn{"Over 2–3 weeks, hard, hoarse, trouble<br/>swallowing, weight loss?"}
  warn -->|yes| ent["Ear, nose and throat specialist fast:<br/>look, scan, needle"]
  warn -->|no| tb{"Night sweats, fever, contact<br/>with tuberculosis?"}
  tb -->|yes| tbt["Tests for tuberculosis,<br/>also HIV"]
  tb -->|no| wait_["Look again in 2 weeks;<br/>it must be gone"]
  click tbt "/diagrams/tuberculosis-history"
```

Point at a box to see the recommendation behind it.

The limits in weeks, “hard”, night sweats, HIV and the needle test are general knowledge.
