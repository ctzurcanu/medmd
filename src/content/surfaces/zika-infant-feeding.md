---
title: 'Infant feeding after maternal Zika exposure'
license: cc-by-nc-sa-3.0-igo
diagram:
  summary: 'When ordinary breastfeeding guidance applies and when feeding difficulties require skilled support.'
  topic: 'Pregnancy and newborn'
  status: draft
  drafted: 2026-12-30
  conditions: [{ name: 'Zika virus infection' }, { name: 'Infant feeding' }]
  specialties: [Obstetrics, Paediatrics]
  systems: [Whole body]
  stages: [Treatment]
  patients: [Infants, Women]
  boxes:
    start: [who-zika-feeding-2021/exposure]
    usual: [who-zika-feeding-2021/exposure]
    issues: [who-zika-feeding-2021/complications]
    standard: none
    skilled: [who-zika-feeding-2021/complications, who-zika-feeding-2021/support]
    adapt: [who-zika-feeding-2021/complications]
    monitor: [who-zika-feeding-2021/support, who-zika-feeding-2021/complications]
columns:
  - kind: text
    id: tx
    title: Diagram
    items:
      - { id: body, body: true, title: 'Infant feeding after maternal Zika exposure' }
  - { kind: evidence, id: ev, title: Recommendations }
links: []
---

```mermaid
flowchart TD
  start["Maternal Zika infection, residence<br/>or travel in a transmission area"] --> usual["Follow usual feeding guidance<br/>including expressed breast milk"]
  usual --> issues{"Infant aged 0–12 months<br/>with complications?"}
  issues -->|no| standard(["Routine feeding by age"])
  issues -->|yes| skilled["Assess feeding with skilled staff<br/>Check sucking and swallowing"]
  skilled --> adapt["Adapt positioning and surroundings<br/>to the infant’s needs"]
  adapt --> monitor(["Support the caregiver<br/>and monitor growth"])
  click standard "/diagrams/breastfeeding-duration"
```

Maternal infection alone does not require stopping breastfeeding. Suspected choking or swallowing problems require individual clinical assessment before changes to feeding texture.
