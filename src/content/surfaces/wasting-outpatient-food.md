---
title: 'Outpatient therapeutic food for severe wasting'
license: cc-by-nc-sa-3.0-igo
diagram:
  summary: 'When a programme can reduce daily energy from ready-to-use therapeutic food and when to maintain the starting amount.'
  topic: 'Children and adolescents'
  status: draft
  drafted: 2026-12-30
  conditions: [{ name: 'Wasting' }, { name: 'Oedema' }]
  specialties: [Paediatrics, Nutrition]
  systems: [Whole body]
  stages: [Treatment, Follow-up]
  patients: [Infants, Children]
  boxes:
    start: [who-wasting-2023/B10]
    severe: [who-wasting-2023/B10]
    full: [who-wasting-2023/B10]
    recovered: [who-wasting-2023/B10, who-wasting-2023/B10-remarks]
    safe: [who-wasting-2023/B10-remarks]
    reduce: [who-wasting-2023/B10]
    review: [who-wasting-2023/B10-remarks]
    exitCare: none
columns:
  - kind: text
    id: tx
    title: Diagram
    items:
      - { id: body, body: true, title: 'Outpatient therapeutic food for severe wasting' }
  - { kind: evidence, id: ev, title: Recommendations }
links: []
---

```mermaid
flowchart TD
  start["Outpatient care at 6–59 months<br/>Start ready-to-use therapeutic food<br/>at 150–185 kcal/kg/day"] --> severe{"Still severely wasted<br/>or any nutritional oedema?"}
  severe -->|yes| full["Maintain 150–185 kcal/kg/day"]
  severe -->|no| recovered{"Growth recovery<br/>criteria met?"}
  recovered -->|no| safe{"Programme permits<br/>safe reduction with<br/>close monitoring?"}
  safe -->|no| full
  safe -->|yes| reduce["May reduce to 100–130 kcal/kg/day"]
  reduce --> review["Review growth and clinical status"]
  full --> review
  review --> severe
  recovered -->|yes| exitCare(["Check all treatment exit criteria"])
  click exitCare "/diagrams/severe-wasting-recovery"
```

Programme managers should assess staffing, monitoring and household food security. Keep the starting quantity if food sharing or another risk makes a reduction unsafe. This outpatient regimen differs from the inpatient transition feed.
