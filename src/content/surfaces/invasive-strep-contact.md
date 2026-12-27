---
title: 'Contact with invasive strep infection'
license: ogl-3.0
diagram:
  summary: 'Which close contacts need antibiotics.'
  topic: Infections
  status: draft
  drafted: 2026-12-27
  conditions: [{ name: 'Group A streptococcal infection' }]
  specialties: [Infectious diseases, Public health, General practice]
  systems: [Immune system]
  stages: [Prevention]
  patients: [Adults, Newborns, Pregnant women]
  boxes:
    start: [ukhsa-igas-2023/con]
    close: [ukhsa-igas-2023/con]
    no: [ukhsa-igas-2023/con]
    two: [ukhsa-igas-2023/two]
    high: [ukhsa-igas-2023/high]
    abx: [ukhsa-igas-2023/when, ukhsa-igas-2023/drug]
    warn: [ukhsa-igas-2023/warn]
columns:
  - kind: text
    id: tx
    title: Diagram
    items:
      - { id: body, body: true, title: 'Contact with invasive strep infection' }
  - { kind: evidence, id: ev, title: Recommendations }
links: []
---

```mermaid
flowchart TD
  start["Someone has invasive<br/>group A strep"] --> close{"Household-type<br/>contact?"}
  close -->|no| no["No antibiotics"]
  close -->|yes| two{"Two or more cases<br/>in the home?"}
  two -->|yes| abx["Penicillin V for 10 days,<br/>within 24 hours if possible"]
  two -->|no| high{"High-risk contact?"}
  high -->|yes| abx
  high -->|no| warn["Explain the warning signs;<br/>watch for 30 days"]
  abx --> warn
```

Point at a box to see the recommendation behind it.

High-risk contacts are people of 75 and over, women from 37 weeks of pregnancy to 28 days after birth, newborns, and people with active chickenpox. Antibiotics start no later than 10 days after the diagnosis.
