---
title: 'Oral nutrition support in older adults'
license: cc-by-nc-sa-3.0-igo
diagram:
  summary: 'How to combine dietary advice, oral supplements and help with eating when an older person is undernourished.'
  topic: 'Metabolism and weight'
  status: draft
  drafted: 2026-12-30
  conditions: [{ name: 'Malnutrition' }, { name: 'Frailty' }]
  specialties: [Geriatrics, Nutrition, General practice]
  systems: [Whole body]
  stages: [Diagnosis, Treatment]
  patients: [Older adults]
  boxes:
    start: [who-nutrition-2019/5A-assess]
    assess: [who-nutrition-2019/5A-assess]
    nutrition: [who-nutrition-2019/5A-care]
    plan: [who-nutrition-2019/5A-care]
    advice: [who-nutrition-2019/5A-care]
    isolation: [who-nutrition-2019/5A-assess, who-nutrition-2019/5A-care]
    help: [who-nutrition-2019/5A-care]
    other: [who-nutrition-2019/5A-assess]
columns:
  - kind: text
    id: tx
    title: Diagram
    items:
      - { id: body, body: true, title: 'Oral nutrition support in older adults' }
  - { kind: evidence, id: ev, title: Recommendations }
links: []
---

```mermaid
flowchart TD
  start["Review intake and weight changes<br/>Check muscle mass and strength"] --> assess{"Undernutrition<br/>identified?"}
  assess -->|yes| nutrition["Offer oral nutritional supplements<br/>with dietary advice"]
  nutrition --> plan["Tailor protein, energy, vitamins<br/>and minerals to individual need"]
  assess -->|no| advice["Discuss adequate intake<br/>and emerging risks"]
  advice --> isolation{"Eating alone limits<br/>food intake?"}
  plan --> isolation
  isolation -->|yes| help(["Consider shared meals<br/>or family-style dining"])
  isolation -->|no| other(["Address other barriers<br/>such as poor oral health"])
```

WHO’s summary identifies a BMI below 18.5 kg/m² as undernutrition. Stable weight can conceal loss of muscle. A trained professional should assess individual needs and the suitability of oral feeding.
