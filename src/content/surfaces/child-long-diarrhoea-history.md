---
title: 'A child with diarrhoea for weeks: what to ask'
license: us-government-work
diagram:
  summary: 'Growing well, or losing weight?'
  topic: Children and adolescents
  anamnesis: Children and adolescents
  status: draft
  drafted: 2026-12-29
  conditions: [{ name: 'Diarrhea' }]
  specialties: [Paediatrics, Gastroenterology]
  systems: [Digestive system]
  stages: [Diagnosis]
  patients: [Children]
  boxes:
    how_: [niddk-child-diarrhoea-2017/how]
    dry: [niddk-child-diarrhoea-2017/exam]
    milk: [niddk-child-diarrhoea-2017/food]
    juice: [niddk-child-diarrhoea-2017/food]
    fam_: [niddk-child-diarrhoea-2017/fam]
    diary: [niddk-child-diarrhoea-2017/food]
    test_: [niddk-child-diarrhoea-2017/test]
    em: none
    grow: none
    spec: none
    trip: none
columns:
  - kind: text
    id: tx
    title: Diagram
    items:
      - { id: body, body: true, title: 'A child with diarrhoea for weeks: what to ask' }
  - { kind: evidence, id: ev, title: Recommendations }
  - kind: anatomy
    id: an
    title: Anatomy
    items:
      - { id: large-intestine, label: Large intestine, latin: 'intestinum crassum', select: ['HA:large-intestine'], view: front }
links:
  - { from: 'box:how_', to: large-intestine, type: shown-on-body }
---

```mermaid
flowchart TD
  how_["Since when, how often,<br/>what does it look like?"] --> dry{"Dry mouth, no tears,<br/>very sleepy?"}
  dry -->|yes| em["Fluids and<br/>hospital now"]
  dry -->|no| grow{"Losing weight, blood, fever,<br/>wakes at night?"}
  grow -->|yes| spec["Specialist soon;<br/>tests"]
  grow -->|no| juice["Much juice, sweet drinks,<br/>sweeteners?"]
  juice --> milk["Worse after milk?<br/>After wheat?"]
  milk --> trip["Travel, well water, animals,<br/>antibiotics lately?"]
  trip --> fam_["Crohn’s, colitis or coeliac<br/>disease in the family?"]
  fam_ --> diary["Diary of food<br/>and stool"]
  diary --> test_["Stool and<br/>blood tests"]
  click fam_ "/diagrams/coeliac-history"
  click trip "/diagrams/child-exposure-history"
```

Point at a box to see the recommendation behind it.

Danger signs, sweeteners, travel, water, animals and antibiotics are general knowledge.
