---
title: 'Illnesses in the family of a child'
license: cdc-public-domain
diagram:
  summary: 'What the children''s doctor needs to know.'
  topic: Children and adolescents
  anamnesis: Family history
  status: draft
  drafted: 2026-12-28
  conditions: [{ name: 'Genetic predisposition to disease' }]
  specialties: [Paediatrics, Medical genetics]
  systems: [Whole body]
  stages: [Prevention, Screening]
  patients: [Children]
  boxes:
    start: none
    know: [cdc-family-child-2026/adop]
    part: [cdc-family-child-2026/adop]
    q1: [cdc-family-child-2026/gen]
    a1: [cdc-family-child-2026/gen]
    q2: [cdc-family-child-2026/dev]
    a2: [cdc-family-child-2026/dev]
    q3: [cdc-family-child-2026/early]
    a3: [cdc-family-child-2026/early]
    up: [cdc-family-child-2026/tell]
columns:
  - kind: text
    id: tx
    title: Diagram
    items:
      - { id: body, body: true, title: 'Illnesses in the family of a child' }
  - { kind: evidence, id: ev, title: Recommendations }
links: []
---

```mermaid
flowchart TD
  start["First visits<br/>of a child"] --> know{"Family<br/>known?"}
  know -->|"adoption, donor"| part["Collect what<br/>can be known"]
  know -->|yes| q1{"Birth defects, inherited illness, early<br/>deaths, parents related?"}
  part --> q1
  q1 -->|yes| a1["Genetic advice; check the<br/>newborn screening"]
  q1 -->|no| q2{"Autism, ADHD, learning or<br/>speech trouble?"}
  a1 --> q2
  q2 -->|yes| a2["Watch development<br/>more closely"]
  q2 -->|no| q3{"Heart disease, high cholesterol, diabetes,<br/>asthma at a young age?"}
  a2 --> q3
  q3 -->|yes| a3["Test and<br/>prevent early"]
  q3 -->|no| up["Ask again when<br/>something changes"]
  a3 --> up
```

Point at a box to see the recommendation behind it.

Early deaths, related parents, speech, asthma and what to do with the answers are general knowledge.
