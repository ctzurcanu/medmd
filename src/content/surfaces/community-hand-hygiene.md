---
title: 'Hand hygiene around meals and caregiving'
license: cc-by-nc-sa-3.0-igo
diagram:
  summary: 'When to clean hands at home or in the community and when alcohol hand rub is suitable.'
  topic: 'Infections'
  status: draft
  drafted: 2026-12-30
  conditions: [{ name: 'Diarrhoea' }, { name: 'Infection prevention' }]
  specialties: [General practice, Public health]
  systems: [Whole body]
  stages: [Prevention]
  patients: [Children, Adults]
  boxes:
    start: [who-community-hands-2025/2-times]
    clean: [who-community-hands-2025/2-times]
    after: [who-community-hands-2025/2-times]
    dirty: [who-community-hands-2025/2-times]
    wash: [who-community-hands-2025/2-method]
    visible: [who-community-hands-2025/2-method, who-community-hands-2025/2-rub]
    dry: [who-community-hands-2025/2-method]
    choice: [who-community-hands-2025/2-rub]
columns:
  - kind: text
    id: tx
    title: Diagram
    items:
      - { id: body, body: true, title: 'Hand hygiene around meals and caregiving' }
  - { kind: evidence, id: ev, title: Recommendations }
links: []
---

```mermaid
flowchart TD
  start["Before food preparation, eating,<br/>feeding or breastfeeding"] --> clean["Clean both hands thoroughly"]
  after["After toilet use, handling faeces,<br/>coughing, sneezing or nose blowing"] --> clean
  dirty["Whenever visibly dirty"] --> wash["Use plain soap and water"]
  clean --> visible{"Visible dirt?"}
  visible -->|yes| wash
  wash --> dry(["Rub all surfaces and rinse<br/>Dry both hands"])
  visible -->|no| choice(["Soap and water or hand rub<br/>with at least 60% alcohol"])
```

These are community hand hygiene recommendations. [Clinical hand hygiene](../hand-hygiene/) has additional requirements.
