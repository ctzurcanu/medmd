---
title: 'Preventing relapse after treatment for wasting'
license: cc-by-nc-sa-3.0-igo
diagram:
  summary: 'Which support to continue for families and when cash assistance or antibiotic prophylaxis needs consideration.'
  topic: 'Children and adolescents'
  status: draft
  drafted: 2026-12-30
  conditions: [{ name: 'Wasting' }, { name: 'Oedema' }]
  specialties: [Paediatrics, Nutrition]
  systems: [Whole body]
  stages: [Follow-up]
  patients: [Infants, Children]
  boxes:
    start: [who-wasting-2023/C1, who-wasting-2023/C2]
    advice: [who-wasting-2023/C1]
    development: [who-wasting-2023/C2]
    severe: [who-wasting-2023/C3, who-wasting-2023/C4, who-wasting-2023/1.6]
    usual: [who-wasting-2023/C1]
    monitor: [who-wasting-2023/1.6, who-wasting-2023/C3]
    hiv: [who-wasting-2023/C4]
    avoid: [who-wasting-2023/C4]
    check: [who-wasting-2023/C4]
columns:
  - kind: text
    id: tx
    title: Diagram
    items:
      - { id: body, body: true, title: 'Preventing relapse after treatment for wasting' }
  - { kind: evidence, id: ev, title: Recommendations }
links: []
---

```mermaid
flowchart TD
  start["After a child finishes<br/>nutritional treatment"] --> advice["Review feeding, warning signs,<br/>safe water and hygiene"]
  advice --> development["Continue responsive care and<br/>play with the caregiver"]
  development --> severe{"Previous severe wasting<br/>or nutritional oedema?"}
  severe -->|no| usual(["Continue family support"])
  severe -->|yes| monitor["Monitor for relapse<br/>Consider cash support if feasible"]
  monitor --> hiv{"HIV negative?"}
  hiv -->|yes| avoid(["Avoid routine daily<br/>co-trimoxazole prevention"])
  hiv -->|no or unknown| check(["Assess HIV status and specific<br/>prevention needs separately"])
```

Continue support for development when the child moves from hospital to outpatient care. Cash assistance may also be considered during outpatient treatment. The antibiotic decision concerns routine prevention after transfer or exit, not treatment of an infection.
