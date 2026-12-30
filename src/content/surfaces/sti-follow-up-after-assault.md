---
title: "STI follow-up after sexual assault in adolescents and adults"
license: cdc-public-domain
diagram:
  summary: "When to review results and repeat testing after the initial visit."
  topic: Sexual health
  status: draft
  drafted: 2026-12-30
  conditions: [{ name: "Sexual assault" }, { name: "Sexually transmitted infections" }]
  specialties: ["Sexual health", "Infectious diseases"]
  systems: ["Reproductive system"]
  stages: ["Follow-up"]
  patients: ["Adults", "Adolescents"]
  boxes:
    start: [cdc-sexual-assault-adults-2021/review]
    review: [cdc-sexual-assault-adults-2021/review]
    given: [cdc-sexual-assault-adults-2021/repeat]
    symptoms: [cdc-sexual-assault-adults-2021/repeat]
    result: [cdc-sexual-assault-adults-2021/repeat]
    positive: [cdc-sexual-assault-adults-2021/review]
    negative: [cdc-sexual-assault-adults-2021/repeat]
    risk: [cdc-sexual-assault-adults-2021/syphilis]
    later: [cdc-sexual-assault-adults-2021/syphilis]
columns:
  - kind: text
    id: tx
    title: Diagram
    items:
      - { id: body, body: true, title: "STI follow-up after sexual assault in adolescents and adults" }
  - { kind: evidence, id: ev, title: Recommendations }
links: []
---

```mermaid
flowchart TD
  start["Initial STI tests after sexual assault"]
  review["Review results in less than one week"]
  given{"Treatment given at the initial visit?"}
  symptoms["Retest for treated infection if symptoms develop"]
  result{"Initial results?"}
  positive["Discuss and treat identified infections"]
  negative["Consider repeat evaluation 1–2 weeks after the assault"]
  risk["If initial syphilis testing was negative and exposure remains possible"]
  later["Consider repeat syphilis tests at 4–6 weeks and three months"]
  start --> review
  review --> given
  given -->|Yes| symptoms
  given -->|No| result
  result -->|Positive| positive
  result -->|Negative| negative
  review --> risk
  risk --> later
```

This chart covers follow-up for bacterial infections after initial care. HIV testing, HIV post-exposure prophylaxis and vaccination have separate schedules. Use trauma-informed care and arrange follow-up with the survivor.
