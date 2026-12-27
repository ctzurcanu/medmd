---
title: 'Large adenoids in children'
license: cc-by-4.0
diagram:
  summary: 'Snoring, open mouth and glue ear.'
  topic: "Eyes, ears, nose and teeth"
  status: draft
  drafted: 2026-12-27
  conditions: [{ name: 'Adenoid hypertrophy' }]
  specialties: [Otorhinolaryngology, Paediatrics]
  systems: [Respiratory system, Sense organs]
  stages: [Treatment]
  patients: [Children]
  boxes:
    start: [dghno-adenoids-2023/sign]
    ap: none
    sleep: none
    sev: [dghno-adenoids-2023/op]
    try: [dghno-adenoids-2023/wait, dghno-adenoids-2023/no]
    ok: [dghno-adenoids-2023/wait]
    grow: none
    op: [dghno-adenoids-2023/op]
    after: [dghno-adenoids-2023/chk, dghno-adenoids-2023/bleed]
columns:
  - kind: text
    id: tx
    title: Diagram
    items:
      - { id: body, body: true, title: 'Large adenoids in children' }
  - { kind: evidence, id: ev, title: Recommendations }
  - kind: anatomy
    id: an
    title: Anatomy
    items:
      - { id: nose, label: Lining of the nose, latin: 'tunica mucosa nasi', select: ['ZA:Mucosa of nasal cavity'], view: front }
links:
  - { from: 'box:start', to: nose, type: shown-on-body }
---

```mermaid
flowchart TD
  start["Mouth breathing, snoring, runny<br/>nose, ear infections"] --> ap{"Pauses in breathing<br/>during sleep?"}
  ap -->|yes| sleep["Ear, nose and throat<br/>doctor soon"]
  ap -->|no| sev{"Many infections or<br/>poor hearing?"}
  sev -->|no| try["Wait; steroid spray in the nose;<br/>no antibiotics"]
  try --> ok{"Better?"}
  ok -->|yes| grow["They shrink<br/>with age"]
  ok -->|no| op["Remove the<br/>adenoids"]
  sev -->|yes| op
  sleep --> op
  op --> after["Watch for bleeding;<br/>hearing test later"]
```

Point at a box to see the recommendation behind it.

Pauses in breathing as a warning are general knowledge.
