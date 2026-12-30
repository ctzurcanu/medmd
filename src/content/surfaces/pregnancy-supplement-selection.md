---
title: 'Choosing antenatal vitamin and mineral supplements'
license: cc-by-nc-sa-3.0-igo
diagram:
  summary: 'Which preparations have a role in research and which should not routinely replace standard prevention.'
  topic: 'Pregnancy and newborn'
  status: draft
  drafted: 2026-12-30
  conditions: [{ name: 'Maternal nutrition' }, { name: 'Micronutrient deficiency' }]
  specialties: [Obstetrics, Nutrition]
  systems: [Whole body]
  stages: [Prevention]
  patients: [Pregnant women]
  boxes:
    start: [who-maternal-2025/iron-prevent]
    separate: [who-maternal-2025/vitamins]
    assess: [who-maternal-2025/vitamins]
    type: [who-maternal-2025/mnp, who-maternal-2025/mms, who-maternal-2025/zinc, who-maternal-2025/vitamins]
    food: [who-maternal-2025/mnp]
    trial: [who-maternal-2025/mms, who-maternal-2025/zinc]
    skip: [who-maternal-2025/vitamins]
    iron: none
columns:
  - kind: text
    id: tx
    title: Diagram
    items:
      - { id: body, body: true, title: 'Choosing antenatal vitamin and mineral supplements' }
  - { kind: evidence, id: ev, title: Recommendations }
links: []
---

```mermaid
flowchart TD
  start["Antenatal supplement review<br/>for general pregnancy outcomes"] --> separate{"Specific deficiency<br/>or treatment need?"}
  separate -->|yes| assess(["Assess that indication separately"])
  separate -->|no| type{"Proposed preparation?"}
  type -->|powder mixed into food| food["Do not routinely replace<br/>iron and folic acid with powders"]
  type -->|multiple nutrients or zinc| trial["Combined supplements with iron<br/>and folic acid, or extra zinc<br/>only in rigorous research"]
  type -->|B6, D or E with C| skip["No routine use for this goal"]
  food --> iron(["Check routine iron and folic acid"])
  trial --> iron
  skip --> iron
  click iron "/diagrams/pregnancy-preventive-iron"
```

These decisions concern improving general maternal and perinatal outcomes. They do not cover treatment of deficiency or symptom-specific care such as vitamin B6 for nausea. Assess calcium and vitamin A under their own population criteria.
