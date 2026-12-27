---
title: 'Ringing in the ears (tinnitus)'
license: us-public-domain
diagram:
  summary: 'What is urgent, and what helps.'
  topic: Eyes, ears, nose and teeth
  status: draft
  drafted: 2026-12-27
  conditions: [{ name: 'Tinnitus' }]
  specialties: [Otorhinolaryngology, Audiology, General practice]
  systems: [Sense organs]
  stages: [Diagnosis, Treatment]
  patients: [Adults]
  boxes:
    start: none
    red: [va-tinnitus-2024/em, va-tinnitus-2024/day, va-tinnitus-2024/urg]
    em: [va-tinnitus-2024/em]
    day: [va-tinnitus-2024/day]
    soon: [va-tinnitus-2024/urg]
    bo: [va-tinnitus-2024/edu]
    ed: [va-tinnitus-2024/edu]
    hl: [va-tinnitus-2024/aid, va-tinnitus-2024/non]
    aid: [va-tinnitus-2024/aid, va-tinnitus-2024/ci]
    cbt: [va-tinnitus-2024/cbt, va-tinnitus-2024/snd, va-tinnitus-2024/no]
columns:
  - kind: text
    id: tx
    title: Diagram
    items:
      - { id: body, body: true, title: 'Ringing in the ears (tinnitus)' }
  - { kind: evidence, id: ev, title: Recommendations }
  - kind: anatomy
    id: an
    title: Anatomy
    items:
      - { id: cochlea, label: Cochlea (inner ear), latin: 'cochlea', select: ['ZA:collection:Cochlea'] }
links:
  - { from: 'box:start', to: cochlea, type: shown-on-body }
---

```mermaid
flowchart TD
  start["Ringing in<br/>the ears"] --> red{"Danger signs?"}
  red -->|facial weakness, stroke signs,<br/>thoughts of suicide| em["Emergency care"]
  red -->|sudden hearing loss<br/>or injury| day["Specialist within<br/>24 hours"]
  red -->|pain, discharge,<br/>pulsating noise| soon["Specialist soon"]
  red -->|none| bo{"Bothersome?"}
  bo -->|no| ed["Explain and<br/>reassure"]
  bo -->|yes| hl{"Hearing loss?"}
  hl -->|yes| aid["Hearing aid"]
  hl -->|no| cbt["Cognitive therapy, use of sound;<br/>no pills or supplements"]
  aid --> cbt
```

Point at a box to see the recommendation behind it.

Sudden loss of hearing has [its own diagram](../sudden-hearing-loss/).
