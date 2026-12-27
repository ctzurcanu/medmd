---
title: "Skin cancer: sun protection counselling"
license: uspstf
diagram:
  summary: "Who is counselled about the sun, and the advice."
  topic: Cancer
  status: draft
  drafted: 2026-12-27
  conditions: [{ name: Skin neoplasms }, { name: Sunburn }]
  specialties: [General practice, Paediatrics, Dermatology]
  systems: [Skin]
  stages: [Prevention]
  patients: [Children, Adolescents, Adults]
  boxes:
    start: none
    fair: [uspstf-skin-2018/fair]
    no: [uspstf-skin-2018/young, uspstf-skin-2018/adults]
    age: [uspstf-skin-2018/young, uspstf-skin-2018/adults]
    counsel: [uspstf-skin-2018/young]
    select: [uspstf-skin-2018/adults]
    advice: [uspstf-skin-2018/advice]
    self: [uspstf-skin-2018/self]
columns:
  - kind: text
    id: tx
    title: Diagram
    items:
      - { id: body, body: true, title: "Skin cancer: sun protection counselling" }
  - { kind: evidence, id: ev, title: Recommendations }
links: []
---

```mermaid
flowchart TD
  start["Person without symptoms"]
  fair{"Fair skin?"}
  no(["Outside this recommendation"])
  age{"Between 6 months and 24 years?"}
  counsel["Counsel the person or the parents"]
  select["Over 24: offer selectively, by risk"]
  advice(["Sunscreen, clothing, shade from 10 am to 4 pm, no indoor tanning"])
  self(["Examining one's own skin: evidence insufficient"])
  start --> fair
  fair -->|"no"| no
  fair -->|"yes"| age
  age -->|"yes"| counsel
  age -->|"no"| select
  counsel --> advice
  select --> advice
  start --> self
```
