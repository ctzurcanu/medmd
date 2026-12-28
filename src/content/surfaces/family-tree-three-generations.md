---
title: 'Draw the family tree'
license: nci-text
diagram:
  summary: 'Three generations, both sides, every relative.'
  topic: Brain and nerves
  anamnesis: Family history
  status: draft
  drafted: 2026-12-28
  conditions: [{ name: 'Medical history taking' }, { name: 'Pedigree' }]
  specialties: [General practice, Medical genetics]
  systems: [Whole body]
  stages: [Screening, Prevention]
  patients: [Adults, Children]
  boxes:
    me: [nci-risk-assessment/three]
    par: [nci-risk-assessment/three]
    gp: [nci-risk-assessment/three]
    ill: [nci-risk-assessment/rel]
    well_: [nci-risk-assessment/well]
    odd: [nci-risk-assessment/spec]
    sure: [nci-risk-assessment/acc]
    chk: [nci-risk-assessment/acc]
    keep: none
columns:
  - kind: text
    id: tx
    title: Diagram
    items:
      - { id: body, body: true, title: 'Draw the family tree' }
  - { kind: evidence, id: ev, title: Recommendations }
links: []
---

```mermaid
flowchart TD
  me["Start with you: age, illnesses,<br/>children, miscarriages"] --> par["Brothers, sisters, parents:<br/>first-degree relatives"]
  par --> gp["Grandparents, uncles, aunts, nephews:<br/>father's side and mother's side"]
  gp --> ill["Each ill relative: which illness,<br/>at what age, still alive?"]
  gp --> well_["Each healthy relative: age now,<br/>or age and cause of death"]
  ill --> odd["Adopted, donor, parents related?<br/>Where did the grandparents come from?"]
  well_ --> odd
  odd --> sure{"Sure about<br/>the illness?"}
  sure -->|no| chk["Ask a second relative;<br/>look for hospital letters"]
  sure -->|yes| keep["Keep the drawing in the file;<br/>add news every few years"]
  chk --> keep
  click ill "/diagrams/cancer-in-the-family-questions"
```

Point at a box to see the recommendation behind it.

The source is about cancer; using the same tree for other illnesses, asking about miscarriages and the last step are general knowledge.
