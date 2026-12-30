---
title: 'Vitamin A during treatment for severe wasting'
license: cc-by-nc-sa-3.0-igo
diagram:
  summary: 'How to check therapeutic food and existing supplements before adding a high dose on admission.'
  topic: 'Children and adolescents'
  status: draft
  drafted: 2026-12-30
  conditions: [{ name: 'Wasting' }, { name: 'Oedema' }, { name: 'Vitamin A deficiency' }]
  specialties: [Paediatrics, Nutrition]
  systems: [Whole body]
  stages: [Treatment]
  patients: [Infants, Children]
  boxes:
    start: [who-wasting-2023/4.1]
    fortified: [who-wasting-2023/4.2]
    avoid: [who-wasting-2023/4.2]
    daily: [who-wasting-2023/4.2]
    dose: [who-wasting-2023/4.3]
    supply: [who-wasting-2023/4.1]
columns:
  - kind: text
    id: tx
    title: Diagram
    items:
      - { id: body, body: true, title: 'Vitamin A during treatment for severe wasting' }
  - { kind: evidence, id: ev, title: Recommendations }
links: []
---

```mermaid
flowchart TD
  start["Severe wasting or nutritional oedema<br/>at 6–59 months"] --> fortified{"WHO-standard F-75,<br/>F-100 or therapeutic<br/>food in use?"}
  fortified -->|yes| avoid["No additional high dose"]
  fortified -->|no| daily{"Vitamin A in another<br/>daily supplement?"}
  daily -->|yes| avoid
  daily -->|no| dose["Confirm inadequate fortification<br/>Give the age-specific high dose<br/>on admission"]
  dose --> supply(["Ensure daily vitamin A supply<br/>throughout treatment"])
  avoid --> supply
```

Count all dietary and supplemental sources. WHO’s daily target of about 5000 IU refers to total provision in therapeutic feeding, not an extra dose on top of fortified food. The admission decision is separate from public health supplementation campaigns.
