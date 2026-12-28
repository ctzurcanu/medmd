---
title: 'Lazy eye (amblyopia)'
license: cc-by-nc-sa-4.0
diagram:
  summary: 'The brain must learn to use the eye, in time.'
  topic: "Eyes, ears, nose and teeth"
  status: draft
  drafted: 2026-12-28
  conditions: [{ name: 'Amblyopia' }]
  specialties: [Ophthalmology, Paediatrics]
  systems: [Sense organs]
  stages: [Screening, Diagnosis, Treatment]
  patients: [Children]
  boxes:
    start: [aios-amblyopia-2020/see]
    white: none
    now: none
    cyc: [aios-amblyopia-2020/cyc]
    gl: [aios-amblyopia-2020/gl, aios-amblyopia-2020/rep]
    ok: none
    patch: [aios-amblyopia-2020/patch]
    alt: [aios-amblyopia-2020/atr]
    fu: [aios-amblyopia-2020/fu]
columns:
  - kind: text
    id: tx
    title: Diagram
    items:
      - { id: body, body: true, title: 'Lazy eye (amblyopia)' }
  - { kind: evidence, id: ev, title: Recommendations }
  - kind: anatomy
    id: an
    title: Anatomy
    items:
      - { id: eyes, label: Eyes, latin: 'bulbi oculi', select: ['LOCAL:bilateral-eyes'], view: front }
links:
  - { from: 'box:start', to: eyes, type: shown-on-body }
---

```mermaid
flowchart TD
  start["Vision test at 3–4 years;<br/>earlier with a squint"] --> white{"White pupil, hanging lid<br/>or sudden squint?"}
  white -->|yes| now["Eye doctor<br/>this week"]
  white -->|no| cyc["Wide pupils, then<br/>measure and look inside"]
  cyc --> gl["Glasses,<br/>all day"]
  gl --> ok{"Both eyes equal after<br/>some months?"}
  ok -->|no| patch["Cover the better eye some<br/>hours a day"]
  patch -->|refused| alt["Atropine ointment in the<br/>better eye twice a week"]
  ok -->|yes| fu["Check every 6–12 months<br/>until 9 years"]
  patch --> fu
  alt --> fu
```

Point at a box to see the recommendation behind it.

Warning signs and the hours of covering are general knowledge. Checks during covering protect the good eye. See [vision screening](../vision-children-screening/).
