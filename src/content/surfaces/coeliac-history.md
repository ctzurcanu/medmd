---
title: 'Could it be coeliac disease? What to ask'
license: us-government-work
diagram:
  summary: 'Belly, blood, skin, bones, and the family.'
  topic: Digestive system
  anamnesis: Asking about a symptom
  status: draft
  drafted: 2026-12-29
  conditions: [{ name: 'Celiac disease' }]
  specialties: [Gastroenterology, General practice, Paediatrics]
  systems: [Digestive system]
  stages: [Diagnosis]
  patients: [Adults, Children]
  boxes:
    gut_: [niddk-coeliac-2020/sym]
    out: [niddk-coeliac-2020/exam]
    with_: [niddk-coeliac-2020/sym]
    fam_: [niddk-coeliac-2020/fam]
    diet: [niddk-coeliac-2020/keep]
    test_: [niddk-coeliac-2020/test]
    any: none
    other: none
    keep_: none
columns:
  - kind: text
    id: tx
    title: Diagram
    items:
      - { id: body, body: true, title: 'Could it be coeliac disease? What to ask' }
  - { kind: evidence, id: ev, title: Recommendations }
  - kind: anatomy
    id: an
    title: Anatomy
    items:
      - { id: small-intestine, label: Small intestine, latin: 'intestinum tenue', select: ['ZA:Duodenum', 'ZA:Jejunum', 'LOCAL:male:small_intestine_illium'], view: front }
links:
  - { from: 'box:gut_', to: small-intestine, type: shown-on-body }
---

```mermaid
flowchart TD
  gut_["Diarrhoea, bloating, belly pain,<br/>or nothing at all?"] --> out["Tired, pale, thin; child not growing;<br/>itchy blisters, mouth sores?"]
  out --> with_["Type 1 diabetes, thyroid disease,<br/>Down syndrome?"]
  with_ --> fam_["Parent, child, brother or sister<br/>with coeliac disease?"]
  fam_ --> any{"Any<br/>yes?"}
  any -->|yes| diet{"Already eating<br/>without gluten?"}
  any -->|no| other["Look for another<br/>cause"]
  diet -->|yes| keep_["Tests may be falsely normal:<br/>ask before changing anything"]
  diet -->|no| test_["Go on eating gluten;<br/>antibody blood test"]
  click test_ "/diagrams/coeliac-diagnosis"
  click other "/diagrams/diarrhoea-food-history"
```

Point at a box to see the recommendation behind it.

The three illnesses are examples from general knowledge.
