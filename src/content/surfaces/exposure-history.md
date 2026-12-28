---
title: 'Could it come from work or home?'
license: cdc-public-domain
diagram:
  summary: 'Dust, fumes, metals, pesticides: ask everyone.'
  topic: Emergencies and surgery
  anamnesis: "Habits, home, work and travel"
  status: draft
  drafted: 2026-12-28
  conditions: [{ name: 'Environmental exposure' }, { name: 'Occupational diseases' }]
  specialties: [General practice, Occupational medicine]
  systems: [Whole body]
  stages: [Diagnosis]
  patients: [Adults]
  boxes:
    start: [atsdr-exposure-2026/all]
    scr: [atsdr-exposure-2026/scr]
    q: [atsdr-exposure-2026/scr]
    work: [atsdr-exposure-2026/work]
    home: [atsdr-exposure-2026/home]
    sus: [atsdr-exposure-2026/dose]
    dose: [atsdr-exposure-2026/dose]
    grp: [atsdr-exposure-2026/grp]
    rep: [atsdr-exposure-2026/grp]
    ref: [atsdr-exposure-2026/ref]
    note_: [atsdr-exposure-2026/all]
columns:
  - kind: text
    id: tx
    title: Diagram
    items:
      - { id: body, body: true, title: 'Could it come from work or home?' }
  - { kind: evidence, id: ev, title: Recommendations }
links: []
---

```mermaid
flowchart TD
  start["Any patient, above all when an<br/>illness is unusual or stays"] --> scr["What is your work? Do you handle dust,<br/>fumes, chemicals, metals?"]
  scr --> q["Better at weekends or on holiday?<br/>Colleagues or family ill too?"]
  q --> work["All jobs since the first one,<br/>also the army; masks, gloves"]
  work --> home["Home: heating, water, renovation,<br/>pesticides, hobbies, neighbours"]
  home --> sus{"Suspicion?"}
  sus -->|no| note_["Write the work<br/>in the file"]
  sus -->|yes| dose["Which substance, which way in,<br/>how much, how long, how often?"]
  dose --> grp{"More people<br/>ill?"}
  grp -->|yes| rep["Tell the health<br/>authority"]
  grp -->|no| ref["Occupational doctor<br/>or poison centre"]
  rep --> ref
```

Point at a box to see the recommendation behind it.


