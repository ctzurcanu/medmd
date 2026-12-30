---
title: "Micronutrients for babies fed human milk"
license: cc-by-nc-sa-3.0-igo
diagram:
  summary: "Distinguishing routine iron from optional zinc and vitamins in preterm or low-birth-weight infants."
  topic: Pregnancy and newborn
  status: draft
  drafted: 2026-12-30
  conditions: [{"name": "Preterm birth"}, {"name": "Low birth weight"}, {"name": "Infant nutrition"}]
  specialties: [Neonatology, Nutrition]
  systems: [Digestive system, Blood]
  stages: [Prevention]
  patients: [Newborns]
  boxes:
    source: [who-preterm-2022/A.10a, who-preterm-2022/A.10b, who-preterm-2022/A.10c, who-preterm-2022/A.10d]
    skip: [who-preterm-2022/A.10a, who-preterm-2022/A.10b, who-preterm-2022/A.10c, who-preterm-2022/A.10d]
    iron: [who-preterm-2022/A.10a]
    options: [who-preterm-2022/A.10b, who-preterm-2022/A.10c]
    age: [who-preterm-2022/A.10d]
    va: [who-preterm-2022/A.10d]
    limit: [who-preterm-2022/A.10d]
columns:
  - kind: text
    id: tx
    title: Diagram
    items:
      - { id: body, body: true, title: "Micronutrients for babies fed human milk" }
  - { kind: evidence, id: ev, title: Recommendations }
  - kind: anatomy
    id: an
    title: Anatomy
    items:
      - { id: duodenum, label: Duodenum, latin: 'duodenum', select: ['ZA:Duodenum'], view: front }
links:
  - { from: 'box:iron', to: duodenum, type: shown-on-body }
---

```mermaid
flowchart TD
  source{"For each nutrient, is there<br/>already another source?"}
  source -->|Yes| skip["Avoid duplicating that supplement"]
  source -->|No iron| iron["Give enteral iron once milk feeds<br/>are well established"]
  source -->|No zinc or vitamin D| options["Discuss each missing nutrient<br/>as an option with the parents"]
  source -->|No vitamin A| age{"Born before 32 weeks or<br/>birth weight below 1.5 kg?"}
  age -->|Yes| va["Consider vitamin A with the parents"]
  age -->|No| limit["No recommendation for vitamin A<br/>in this group"]
```

This pathway covers babies born before 37 weeks or weighing less than 2.5 kg at birth. Apply the check separately to each nutrient. Review all sources when the feeding plan changes. This chart does not specify doses.
