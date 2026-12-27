---
title: 'Chronic fatigue syndrome (ME/CFS)'
license: cc-by-4.0
diagram:
  summary: 'When effort makes everything worse.'
  topic: Brain and nerves
  status: draft
  drafted: 2026-12-27
  conditions: [{ name: 'Chronic fatigue syndrome' }]
  specialties: [General practice, Neurology]
  systems: [Nervous system, Immune system]
  stages: [Diagnosis, Treatment]
  patients: [Adults, Adolescents]
  boxes:
    start: none
    tests: [euromene-2021/excl, euromene-2021/early]
    found: [euromene-2021/excl]
    tr: [euromene-2021/excl]
    pem: [euromene-2021/pem]
    oth: none
    time: [euromene-2021/six, euromene-2021/key]
    sup: [euromene-2021/early]
    dx: [euromene-2021/pace]
    sym: [euromene-2021/low]
    fu: none
columns:
  - kind: text
    id: tx
    title: Diagram
    items:
      - { id: body, body: true, title: 'Chronic fatigue syndrome (ME/CFS)' }
  - { kind: evidence, id: ev, title: Recommendations }
links: []
---

```mermaid
flowchart TD
  start["New, severe tiredness<br/>for weeks"] --> tests["Blood tests, sleep, mood,<br/>medicines, examination"]
  tests --> found{"Other cause<br/>found?"}
  found -->|yes| tr["Treat it"]
  found -->|no| pem{"Worse for a day or more<br/>after small effort?"}
  pem -->|no| oth["Think of sleep, mood,<br/>overload; look again"]
  pem -->|yes| time{"6 months; in children<br/>3 months?"}
  time -->|not yet| sup["Begin with pacing<br/>already now"]
  time -->|yes| dx["ME/CFS: pacing, stay inside<br/>the energy you have"]
  sup --> dx
  dx --> sym["Treat sleep, pain, dizziness;<br/>begin with low doses"]
  sym --> fu["Letter for school or work; home<br/>visits when severe"]
```

Point at a box to see the recommendation behind it.

Do not push with a fixed plan of growing exercise. That and the last box are general knowledge.
