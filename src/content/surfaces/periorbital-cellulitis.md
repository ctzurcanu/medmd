---
title: 'Periorbital cellulitis and signs of deeper infection'
license: cc-by-nc-sa-3.0-igo
diagram:
  summary: 'When eyelid infection can be treated at home and when to assess for orbital cellulitis in hospital.'
  topic: 'Eyes, ears, nose and teeth'
  status: draft
  drafted: 2026-12-30
  conditions: [{ name: 'Periorbital cellulitis' }, { name: 'Orbital cellulitis' }]
  specialties: [Ophthalmology, Paediatrics, Emergency medicine]
  systems: [Sense organs]
  stages: [Diagnosis, Treatment, Follow-up]
  patients: [Children, Adults]
  boxes:
    start: [who-aware-2022/10-lid]
    orbit: [who-aware-2022/10-lid, who-aware-2022/10-admit]
    admit: [who-aware-2022/10-admit]
    scan: [who-aware-2022/10-scan]
    mild: [who-aware-2022/10-outpatient]
    follow: [who-aware-2022/10-outpatient]
    review: [who-aware-2022/10-outpatient, who-aware-2022/10-admit]
    oral: [who-aware-2022/10-outpatient]
    worse: [who-aware-2022/10-admit]
    continueCare: [who-aware-2022/10-outpatient]
columns:
  - kind: text
    id: tx
    title: Diagram
    items:
      - { id: body, body: true, title: 'Periorbital cellulitis and signs of deeper infection' }
  - { kind: evidence, id: ev, title: Recommendations }
  - kind: anatomy
    id: an
    title: Anatomy
    items:
      - { id: eyes, label: Eyes, select: ['LOCAL:bilateral-eyes'], view: front }
links:
  - { from: 'box:start', to: eyes, type: shown-on-body }
  - { from: 'box:orbit', to: eyes, type: shown-on-body }
  - { from: 'box:scan', to: eyes, type: shown-on-body }
---

```mermaid
flowchart TD
  start["Red, swollen and tender eyelid<br/>Check vision and eye movement"] --> orbit{"Orbital signs or<br/>unreliable exam?"}
  orbit -->|yes| admit["Urgent hospital care<br/>Assess for orbital cellulitis"]
  admit --> scan(["Consider CT of orbits and<br/>sinuses for suspected spread"])
  orbit -->|no| mild{"Mild illness, no toxicity<br/>and age over 1 year?"}
  mild -->|no| review(["Hospital assessment"])
  mild -->|yes| follow{"Close follow-up<br/>assured?"}
  follow -->|no| review
  follow -->|yes| oral["Oral antibiotics<br/>with close review"]
  oral --> worse{"Worse at any point<br/>or no improvement<br/>in 24–48 hours?"}
  worse -->|yes| admit
  worse -->|no| continueCare(["Continue close follow-up"])
```

Orbital warning signs include painful or restricted eye movement, a protruding eye or reduced vision. A child under one year or any severely ill patient generally needs admission even if there are no obvious orbital signs. Do not wait for a scheduled review if symptoms worsen.
