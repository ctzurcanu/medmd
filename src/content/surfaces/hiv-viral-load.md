---
title: 'Viral load during HIV treatment'
license: za-ndoh
diagram:
  summary: 'What to do when the virus is found again.'
  topic: Infections
  status: draft
  drafted: 2026-12-27
  conditions: [{ name: 'HIV infection' }]
  specialties: [Infectious diseases, General practice]
  systems: [Immune system]
  stages: [Follow-up]
  patients: [Adults]
  boxes:
    start: [za-hiv/v1]
    sup: [za-hiv/v2]
    go: [za-hiv/v1]
    help: [za-hiv/v2]
    rep: [za-hiv/v2, za-hiv/v3]
    deep: [za-hiv/v3, za-hiv/v4]
    six: [za-hiv/v3]
    exp: [za-hiv/v4]
columns:
  - kind: text
    id: tx
    title: Diagram
    items:
      - { id: body, body: true, title: 'Viral load during HIV treatment' }
  - { kind: evidence, id: ev, title: Recommendations }
links: []
---

```mermaid
flowchart TD
  start["Viral load at 3 and<br/>10 months, then yearly"] --> sup{"Over 50<br/>copies/ml?"}
  sup -->|no| go["Go on, next<br/>test in a year"]
  sup -->|yes| help["Ask about missed doses, side effects,<br/>other medicines; repeat after 3 months"]
  help --> rep{"Still over 50?"}
  rep -->|no| go
  rep -->|yes| deep{"Over 2 years on treatment and<br/>twice 1,000 or more?"}
  deep -->|no| six["More support, repeat<br/>after 6 months"]
  deep -->|yes| exp["HIV expert: is a resistance<br/>test needed?"]
  six --> rep
```

Point at a box to see the recommendation behind it.

These steps are for treatment with dolutegravir. Resistance to it is rare, so help with taking the tablets comes first.
