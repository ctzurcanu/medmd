---
title: 'Where do you live? Questions on housing'
license: ogl-3.0
diagram:
  summary: 'A roof is not enough: is it fit to live in?'
  topic: Mental health and substance use
  anamnesis: "Habits, home, work and travel"
  status: draft
  drafted: 2026-12-29
  conditions: [{ name: 'Housing' }, { name: 'Ill-housed persons' }]
  specialties: [General practice, Emergency medicine]
  systems: [Whole body]
  stages: [Screening, Prevention]
  patients: [Adults]
  boxes:
    where_: [ohid-homeless-2026/ask]
    rough_: [ohid-homeless-2026/rough]
    lose: [ohid-homeless-2026/duty]
    fit_: [ohid-homeless-2026/ask]
    money_: [ohid-homeless-2026/ask]
    reg_: [ohid-homeless-2026/reg]
    write: [ohid-homeless-2026/ask]
    hosp: [ohid-homeless-2026/disc]
    safe_: [ohid-homeless-2026/safe]
    ref: none
columns:
  - kind: text
    id: tx
    title: Diagram
    items:
      - { id: body, body: true, title: 'Where do you live? Questions on housing' }
  - { kind: evidence, id: ev, title: Recommendations }
links: []
---

```mermaid
flowchart TD
  where_{"Where did you<br/>sleep last night?"} -->|"street, car, shelter"| rough_["Outreach team; ask about mood,<br/>alcohol, drugs, wounds"]
  where_ -->|"friends, hostel"| lose
  where_ -->|own home| fit_["Warm, dry, enough room,<br/>stairs, kitchen?"]
  rough_ --> hosp["In hospital: no discharge<br/>to the street"]
  fit_ --> lose{"Could you lose it<br/>in the next 2 months?"}
  hosp --> safe_
  lose -->|yes| ref["With consent: refer to<br/>the housing office"]
  lose -->|no| money_["Enough money for heating, food,<br/>medicine? Benefits?"]
  ref --> safe_["Safe there? Violence,<br/>pressure, children?"]
  money_ --> reg_["Family doctor<br/>and dentist?"]
  safe_ --> reg_
  reg_ --> write["Write it down;<br/>ask again"]
  click safe_ "/diagrams/partner-violence-screening"
  click rough_ "/diagrams/drug-use-screening"
```

Point at a box to see the recommendation behind it.

For England. The details of a fit home, and heating, food and medicine, are general knowledge.
