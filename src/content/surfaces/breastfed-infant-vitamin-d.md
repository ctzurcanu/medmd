---
title: 'Vitamin D decisions for breastfed infants'
license: cc-by-nc-sa-3.0-igo
diagram:
  summary: 'How birth history and national rickets prevention guidance affect the application of WHO recommendations.'
  topic: 'Pregnancy and newborn'
  status: draft
  drafted: 2026-12-30
  conditions: [{ name: 'Vitamin D deficiency' }, { name: 'Infant nutrition' }]
  specialties: [Obstetrics, Paediatrics]
  systems: [Whole body]
  stages: [Prevention]
  patients: [Infants]
  boxes:
    start: [who-maternal-2025/vitamin-D-term, who-preterm-2022/A.10c]
    preterm: [who-maternal-2025/vitamin-D-term, who-preterm-2022/A.10c]
    separate: none
    policy: [who-maternal-2025/vitamin-D-term]
    local: [who-maternal-2025/vitamin-D-term]
    research: [who-maternal-2025/vitamin-D-term]
columns:
  - kind: text
    id: tx
    title: Diagram
    items:
      - { id: body, body: true, title: 'Vitamin D decisions for breastfed infants' }
  - { kind: evidence, id: ev, title: Recommendations }
links: []
---

```mermaid
flowchart TD
  start["Breastfed infant<br/>Review vitamin D sources"] --> preterm{"Preterm or<br/>low birth weight?"}
  preterm -->|yes| separate(["Check the neonatal<br/>micronutrient pathway"])
  preterm -->|no| policy{"National guidance on<br/>preventing rickets or<br/>individual indication?"}
  policy -->|yes| local(["Follow the applicable plan<br/>with the infant’s clinician"])
  policy -->|no| research(["WHO limits routine use for<br/>general health outcomes<br/>to rigorous research"])
  click separate "/diagrams/preterm-micronutrients"
```

Many countries recommend vitamin D in early infancy to prevent rickets. The WHO research recommendation for general health outcomes in breastfed term infants does not replace an individual prescription or a national prevention policy.
