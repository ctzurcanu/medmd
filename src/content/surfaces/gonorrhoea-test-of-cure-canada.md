---
title: "Gonorrhoea follow-up in Canada"
license: ogl-canada
diagram:
  summary: "Plan tests of cure at each infected site, investigate possible treatment failure and schedule screening for reinfection."
  topic: Sexual health
  status: draft
  drafted: 2026-12-30
  conditions: [{ name: "Gonorrhoea" }]
  specialties: ["Sexual health", "Infectious diseases"]
  systems: ["Reproductive system"]
  stages: ["Follow-up"]
  patients: ["Adults", "Adolescents"]
  boxes:
    start: [phac-gonorrhoea-treatment-2026/cure]
    suspect: [phac-gonorrhoea-treatment-2026/failure]
    routine: [phac-gonorrhoea-treatment-2026/cure]
    notify: [phac-gonorrhoea-treatment-2026/advice]
    when: [phac-gonorrhoea-treatment-2026/investigate]
    early: [phac-gonorrhoea-treatment-2026/investigate]
    later: [phac-gonorrhoea-treatment-2026/investigate]
    boundary: [phac-gonorrhoea-treatment-2026/investigate]
    again: [phac-gonorrhoea-treatment-2026/retest]
columns:
  - kind: text
    id: tx
    title: Diagram
    items:
      - { id: body, body: true, title: "Gonorrhoea follow-up in Canada" }
  - { kind: evidence, id: ev, title: Recommendations }
links: []
---

```mermaid
flowchart TD
  start["Plan a test of cure at every positive site"]
  suspect{"Suspect treatment failure?"}
  routine["Culture from day 3, NAAT after 3 to 4 weeks"]
  notify["Notify public health promptly and seek specialist advice"]
  when{"Time since treatment ended?"}
  early["Request culture"]
  later["Request culture and NAAT"]
  boundary["Check local timing for adding NAAT to culture"]
  again["Plan reinfection screening at 6 months"]
  start --> suspect
  suspect -->|No| routine
  suspect -->|Yes| notify
  notify --> when
  when -->|Under 3 weeks| early
  when -->|Exactly 3 weeks| boundary
  when -->|Over 3 weeks| later
  start --> again
```

Use the Canadian schedule. A nucleic acid amplification test (NAAT) can detect residual material after cure. For persistent symptoms assess adherence, further exposure, other infections and noninfectious causes. Discuss timing with the local service if exactly three weeks have elapsed.
