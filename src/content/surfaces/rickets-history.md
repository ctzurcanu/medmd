---
title: 'Bow legs or thick wrists: what to ask'
license: cc-by-nc-4.0
diagram:
  summary: 'Food, sun, family, teeth, medicines.'
  topic: Children and adolescents
  anamnesis: Children and adolescents
  status: draft
  drafted: 2026-12-29
  conditions: [{ name: 'Rickets' }]
  specialties: [Paediatrics, Endocrinology]
  systems: [Musculoskeletal system, Endocrine system]
  stages: [Diagnosis]
  patients: [Children]
  boxes:
    start: [esb-rickets-2024/sign]
    fit_: [esb-rickets-2024/fit]
    food_: [esb-rickets-2024/hist]
    sun_: [esb-rickets-2024/hist]
    gut_: [esb-rickets-2024/hist]
    pill: [esb-rickets-2024/hist]
    fam_: [esb-rickets-2024/sib]
    teeth_: [esb-rickets-2024/teeth]
    lump: [esb-rickets-2024/tumour]
    xray_: [esb-rickets-2024/xray]
    em: none
columns:
  - kind: text
    id: tx
    title: Diagram
    items:
      - { id: body, body: true, title: 'Bow legs or thick wrists: what to ask' }
  - { kind: evidence, id: ev, title: Recommendations }
  - kind: anatomy
    id: an
    title: Anatomy
    items:
      - { id: tibia, label: Shin bone, latin: 'tibia', select: ['TA98BODY:A02.5.06.001'], view: front }
links:
  - { from: 'box:start', to: tibia, type: shown-on-body }
---

```mermaid
flowchart TD
  start["Bow legs, thick wrists, late walking,<br/>soft skull?"] --> fit_{"Seizures, cramps,<br/>floppy?"}
  fit_ -->|yes| em["Hospital: measure<br/>calcium now"]
  fit_ -->|no| food_["Breast milk only? Vitamin D drops?<br/>Milk, cheese, egg, fish?"]
  food_ --> sun_["Outside each day?<br/>Skin covered?"]
  sun_ --> gut_["Long diarrhoea, pale fat stools,<br/>liver or kidney illness?"]
  gut_ --> pill["Medicines for<br/>seizures?"]
  pill --> fam_["Brother, sister or parent with<br/>bow legs, short, bad teeth?"]
  fam_ --> teeth_["Late teeth? Abscess<br/>without decay?"]
  teeth_ --> lump["Severe bone pain, weakness,<br/>a lump?"]
  lump --> xray_["X-ray wrists and knees;<br/>blood tests"]
  click xray_ "/diagrams/rickets"
  click gut_ "/diagrams/child-long-diarrhoea-history"
```

Point at a box to see the recommendation behind it.

The food examples, late walking and seizure medicines as an example are general knowledge.
