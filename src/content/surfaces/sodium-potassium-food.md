---
title: 'Sodium and potassium targets from food'
license: cc-by-nc-sa-3.0-igo
diagram:
  summary: 'How adult dietary targets for blood pressure change for children and when individual advice is needed.'
  topic: 'Metabolism and weight'
  status: draft
  drafted: 2026-12-30
  conditions: [{ name: 'Hypertension' }, { name: 'Cardiovascular disease' }]
  specialties: [General practice, Nutrition]
  systems: [Cardiovascular system]
  stages: [Prevention]
  patients: [Children, Adults]
  boxes:
    start: [who-salt-2025/sodium, who-salt-2025/potassium]
    risk: [who-salt-2025/limits]
    plan: [who-salt-2025/limits]
    age: [who-salt-2025/sodium, who-salt-2025/potassium-target]
    adult: [who-salt-2025/sodium, who-salt-2025/potassium, who-salt-2025/potassium-target]
    child: [who-salt-2025/sodium, who-salt-2025/potassium-target]
    salt: [who-nutrition-2019/IB-salt]
    check: none
columns:
  - kind: text
    id: tx
    title: Diagram
    items:
      - { id: body, body: true, title: 'Sodium and potassium targets from food' }
  - { kind: evidence, id: ev, title: Recommendations }
links: []
---

```mermaid
flowchart TD
  start["Review sodium and potassium<br/>from food for blood pressure"] --> risk{"Kidney impairment or<br/>reduced potassium excretion?"}
  risk -->|yes| plan(["Review potassium needs<br/>with the clinical team"])
  risk -->|no| age{"Age group?"}
  age -->|adult| adult["Below 2000 mg sodium a day<br/>Aim for at least 3510 mg<br/>potassium from food"]
  age -->|child aged 2–15| child["Scale both adult amounts down<br/>according to energy needs"]
  adult --> salt["Reduce salt and choose iodised<br/>salt when salt is used"]
  child --> salt
  salt --> check(["Check suitability of salt substitutes"])
  click check "/diagrams/lower-sodium-salt"
```

Two grams of sodium correspond to about five grams of salt from all sources. The potassium target concerns food. It does not prescribe potassium tablets. Individual clinical restrictions take precedence.
