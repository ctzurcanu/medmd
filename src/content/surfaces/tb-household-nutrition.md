---
title: 'Food assistance for households affected by TB'
license: cc-by-nc-sa-3.0-igo
diagram:
  summary: 'How to combine nutrition screening during contact tracing with household food assistance in food-insecure settings.'
  topic: 'Infections'
  status: draft
  drafted: 2026-12-30
  conditions: [{ name: 'Tuberculosis' }, { name: 'Food insecurity' }]
  specialties: [Infectious diseases, Nutrition]
  systems: [Whole body]
  stages: [Screening, Prevention]
  patients: [Children, Adults]
  boxes:
    start: [who-tb-comorbidities-2025/N2]
    low: [who-tb-comorbidities-2025/N2]
    care: [who-tb-comorbidities-2025/N2]
    local: [who-tb-comorbidities-2025/N6]
    food: [who-tb-comorbidities-2025/N6]
    follow: [who-tb-comorbidities-2025/N2]
columns:
  - kind: text
    id: tx
    title: Diagram
    items:
      - { id: body, body: true, title: 'Food assistance for households affected by TB' }
  - { kind: evidence, id: ev, title: Recommendations }
links: []
---

```mermaid
flowchart TD
  start["At household contact tracing<br/>Offer nutrition assessment<br/>and counselling to contacts"] --> low{"Undernutrition<br/>identified?"}
  low -->|yes| care["Arrange appropriate<br/>nutritional care"]
  low -->|no| local{"Food-insecure setting?"}
  care --> local
  local -->|yes| food(["Offer food baskets plus multiple<br/>micronutrients to the whole household"])
  local -->|no| follow(["Continue contact care and<br/>individual nutrition support"])
```

Include the person with TB in the household offer. Food assistance in a food-insecure setting does not depend on finding undernutrition in a contact. Supplements alone do not replace the food basket.
