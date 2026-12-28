---
title: 'Cancer in the family: what to ask'
license: nci-text
diagram:
  summary: 'Which cancer, at what age, on which side?'
  topic: Brain and nerves
  anamnesis: Family history
  status: draft
  drafted: 2026-12-28
  conditions: [{ name: 'Neoplasms' }, { name: 'Genetic predisposition to disease' }]
  specialties: [General practice, Oncology, Medical genetics]
  systems: [Whole body]
  stages: [Screening, Prevention]
  patients: [Adults]
  boxes:
    where_: [nci-risk-assessment/rel]
    age: [nci-risk-assessment/rel]
    both_: [nci-risk-assessment/rel, nci-risk-assessment/sign]
    doubt: [nci-risk-assessment/acc]
    flag: [nci-risk-assessment/sign]
    ref: [nci-risk-assessment/pre]
    start: none
    rep: none
    scr: none
columns:
  - kind: text
    id: tx
    title: Diagram
    items:
      - { id: body, body: true, title: 'Cancer in the family: what to ask' }
  - { kind: evidence, id: ev, title: Recommendations }
links: []
---

```mermaid
flowchart TD
  start["A relative had cancer"] --> where_["Where did it start? Not only<br/>where it spread to"]
  where_ --> age["How old at diagnosis?"]
  age --> both_["A second cancer? Both breasts,<br/>both kidneys? An operation to prevent it?"]
  both_ --> doubt{"Womb, ovary, bowel,<br/>or unsure?"}
  doubt -->|yes| rep["Often misremembered: ask for<br/>the pathology report"]
  doubt -->|no| flag{"Young, several relatives or<br/>generations, rare tumour?"}
  rep --> flag
  flag -->|yes| ref["Offer genetic<br/>counselling"]
  flag -->|no| scr["Usual screening<br/>for the age"]
  click ref "/diagrams/before-a-gene-test"
```

Point at a box to see the recommendation behind it.

Usual screening for those without signs is general knowledge.
