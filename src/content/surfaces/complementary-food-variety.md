---
title: 'First foods at 6–23 months'
license: cc-by-nc-sa-3.0-igo
diagram:
  summary: 'How to vary foods across the day and choose safe textures.'
  topic: Children and adolescents
  status: draft
  drafted: 2026-12-30
  conditions: [{ name: 'Infant nutrition' }, { name: 'Complementary feeding' }]
  specialties: [Paediatrics, Nutrition]
  systems: [Digestive system]
  stages: [Prevention]
  patients: [Infants, Children]
  boxes:
    start: [who-complementary-2023/Scope, who-complementary-2023/3]
    daily: [who-complementary-2023/4a, who-complementary-2023/4b]
    seeds: [who-complementary-2023/4c, who-complementary-2023/4-remarks]
    texture: [who-complementary-2023/4-remarks]
    change: [who-complementary-2023/4-remarks]
    grains: [who-complementary-2023/4-remarks]
    whole: [who-complementary-2023/4-remarks]
    drinks: none
columns:
  - kind: text
    id: tx
    title: Diagram
    items:
      - { id: body, body: true, title: 'First foods at 6–23 months' }
  - { kind: evidence, id: ev, title: Recommendations }
  - kind: anatomy
    id: an
    title: Anatomy
    items:
      - { id: oropharynx, label: 'Throat (oropharynx)', select: ['ZA:Oropharynx'], view: side }
links:
  - { from: 'box:texture', to: oropharynx, type: shown-on-body }
---

```mermaid
flowchart TD
  start["At 6 months (180 days),<br/>add food alongside milk"] --> daily["Every day, include fruit,<br/>vegetables and a food<br/>such as egg, fish or meat"]
  daily --> seeds["Offer pulses, nuts and seeds often.<br/>Limit starchy staples"]
  seeds --> texture{"Can the child swallow<br/>this texture safely?"}
  texture -->|no| change["Change the texture to<br/>avoid choking"]
  change --> texture
  texture -->|yes| grains{"Serving grains?"}
  grains -->|yes| whole["Choose whole grains"]
  grains -->|no| drinks(["Check snacks and drinks"])
  whole --> drinks
  click drinks "/diagrams/complementary-food-drinks"
```

WHO gives six months as the population target. Some infants may benefit from an earlier start after individual assessment. Continue breastfeeding where applicable.

This guide covers routine feeding. It excludes preterm or low-birth-weight infants, children with disabilities, children in emergencies and those with or recovering from acute malnutrition or serious illness.
