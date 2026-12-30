---
title: 'Hospital feeding for severe wasting under six months'
license: cc-by-nc-sa-3.0-igo
diagram:
  summary: 'Which supplementary feed to use with and without nutritional oedema, and when to support replacement feeding.'
  topic: 'Children and adolescents'
  status: draft
  drafted: 2026-12-30
  conditions: [{ name: 'Wasting' }, { name: 'Oedema' }, { name: 'Infant nutrition' }]
  specialties: [Paediatrics, Nutrition]
  systems: [Whole body]
  stages: [Treatment]
  patients: [Infants]
  boxes:
    start: [who-wasting-2023/A5, who-wasting-2023/A6, who-wasting-2023/A7a]
    support: [who-wasting-2023/A7a]
    possible: [who-wasting-2023/A7de]
    replace: [who-wasting-2023/A7de]
    extra: [who-wasting-2023/A7a, who-wasting-2023/A7b, who-wasting-2023/A7c]
    swelling: [who-wasting-2023/A7b]
    oedema: [who-wasting-2023/A7b]
    milk: [who-wasting-2023/A7b]
    check: none
columns:
  - kind: text
    id: tx
    title: Diagram
    items:
      - { id: body, body: true, title: 'Hospital feeding for severe wasting under six months' }
  - { kind: evidence, id: ev, title: Recommendations }
links: []
---

```mermaid
flowchart TD
  start["Severe wasting or nutritional oedema<br/>Assess infant and caregiver together"] --> support["Support breastfeeding or relactation<br/>Assess alternatives if unsuccessful"]
  support --> possible{"Breastfeeding<br/>feasible?"}
  possible -->|no| replace["Arrange adequate replacement feeds<br/>Teach safe preparation for home"]
  possible -->|yes| extra["Add a supplementary feed<br/>Prefer supplementary suckling if feasible"]
  extra --> swelling{"Nutritional oedema?"}
  swelling -->|yes| oedema["Supplement with infant<br/>formula or F-75"]
  swelling -->|no| milk["Prefer expressed breast milk<br/>If unavailable use infant formula,<br/>F-75 or diluted F-100"]
  replace --> check(["Check transfer readiness"])
  oedema --> check
  milk --> check
  click check "/diagrams/infant-growth-transfer"
```

Use a trained inpatient team. If relactation is impossible, discuss safe wet nursing where feasible. F-75 and F-100 are therapeutic milks. Avoid full-strength F-100 during instability, diarrhoea, dehydration or nutritional oedema. Address the caregiver’s physical and mental health.
