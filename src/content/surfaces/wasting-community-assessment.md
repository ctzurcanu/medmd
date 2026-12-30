---
title: 'Assessing wasting in the community'
license: cc-by-nc-sa-3.0-igo
diagram:
  summary: 'Who can assess a child aged 6–59 months and how primary care measurements complement outreach screening.'
  topic: 'Children and adolescents'
  status: draft
  drafted: 2026-12-30
  conditions: [{ name: 'Malnutrition' }, { name: 'Wasting' }]
  specialties: [Paediatrics, Nutrition]
  systems: [Whole body]
  stages: [Screening, Diagnosis]
  patients: [Infants, Children]
  boxes:
    start: [who-wasting-2023/B17, who-wasting-2023/BP1]
    place: [who-wasting-2023/B17]
    team: [who-wasting-2023/B17]
    screen: [who-wasting-2023/B17, who-wasting-2023/BP1]
    refer: [who-wasting-2023/B17]
    measure: [who-wasting-2023/BP1]
    action: [who-wasting-2023/B1, who-wasting-2023/B17]
    classify: none
columns:
  - kind: text
    id: tx
    title: Diagram
    items:
      - { id: body, body: true, title: 'Assessing wasting in the community' }
  - { kind: evidence, id: ev, title: Recommendations }
  - kind: anatomy
    id: an
    title: Anatomy
    items:
      - { id: arm, label: 'Upper arm (biceps)', select: ['TA98MAJORMUSCLE:A04.6.02.013'], view: front }
links:
  - { from: 'box:screen', to: arm, type: shown-on-body }
---

```mermaid
flowchart TD
  start["Assess growth at 6–59 months"] --> place{"Community outreach?"}
  place -->|yes| team{"Trained health worker<br/>with regular supervision?"}
  team -->|yes| screen["Check mid-upper arm<br/>circumference and oedema"]
  team -->|no| refer["Arrange assessment by a<br/>qualified health service"]
  place -->|no| measure["In primary care measure<br/>weight and length or height"]
  refer --> measure
  screen --> action["Assess urgency and arrange<br/>appropriate care or referral"]
  measure --> action
  action --> classify(["Check severity criteria"])
  click classify "/diagrams/wasting-classification"
```

Prioritise emergencies at first contact. Arm circumference can help identify wasting. It cannot establish overweight or obesity. At the facility, interpret weight for length or height using WHO growth standards.
