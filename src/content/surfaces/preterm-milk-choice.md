---
title: "Fortifying human milk or choosing preterm formula"
license: cc-by-nc-sa-3.0-igo
diagram:
  summary: "Which infants qualify for a discussion of enriched feeds."
  topic: Pregnancy and newborn
  status: draft
  drafted: 2026-12-30
  conditions: [{"name": "Preterm birth"}, {"name": "Low birth weight"}, {"name": "Infant nutrition"}]
  specialties: [Neonatology, Nutrition]
  systems: [Digestive system]
  stages: [Treatment]
  patients: [Newborns]
  boxes:
    small: [who-preterm-2022/A.4, who-preterm-2022/A.5]
    human: [who-preterm-2022/A.2, who-preterm-2022/A.3]
    fort: [who-preterm-2022/A.4]
    routine: [who-preterm-2022/A.4]
    formula: [who-preterm-2022/A.5]
    enrich: [who-preterm-2022/A.5]
    assess: [who-preterm-2022/A.5]
columns:
  - kind: text
    id: tx
    title: Diagram
    items:
      - { id: body, body: true, title: "Fortifying human milk or choosing preterm formula" }
  - { kind: evidence, id: ev, title: Recommendations }
  - kind: anatomy
    id: an
    title: Anatomy
    items:
      - { id: stomach, label: Stomach, latin: 'gaster', select: ['ZA:Stomach'] }
links:
  - { from: 'box:fort', to: stomach, type: shown-on-body }
---

```mermaid
flowchart TD
  small{"Born before 32 weeks or<br/>birth weight below 1.5 kg?"}
  small -->|Yes| human{"Receiving maternal<br/>or donor milk?"}
  human -->|Yes| fort["Consider a multicomponent fortifier<br/>with the parents"]
  human -->|Neither available| enrich["Consider nutrient-enriched preterm<br/>formula with the parents"]
  small -->|No| formula{"Is human milk available?"}
  formula -->|Yes| routine["No routine multicomponent fortifier"]
  formula -->|No| assess["Assess individually<br/>No preferred formula established"]
```

This pathway covers babies born before 37 weeks or weighing less than 2.5 kg at birth. Start with [selection of the first milk feed](../preterm-first-feed/). Discuss benefits, possible harms and uncertainty before changing feeds.
