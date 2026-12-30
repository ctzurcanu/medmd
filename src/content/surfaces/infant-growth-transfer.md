---
title: 'Transfer from hospital for poor growth under six months'
license: cc-by-nc-sa-3.0-igo
diagram:
  summary: 'Clinical stability, feeding and family support before an infant can continue care outside hospital.'
  topic: 'Children and adolescents'
  status: draft
  drafted: 2026-12-30
  conditions: [{ name: 'Growth disorders' }, { name: 'Malnutrition' }]
  specialties: [Paediatrics, Nutrition]
  systems: [Whole body]
  stages: [Treatment, Follow-up]
  patients: [Infants]
  boxes:
    start: [who-wasting-2023/A3-health]
    stable: [who-wasting-2023/A3-health]
    stay: [who-wasting-2023/A3-health, who-wasting-2023/A3-feeds]
    illness: [who-wasting-2023/A3-health]
    weight: [who-wasting-2023/A3-feeds]
    plan: [who-wasting-2023/A3-support]
    ready: [who-wasting-2023/A3-support]
    fill: [who-wasting-2023/A3-support]
    out: [who-wasting-2023/A3-support]
    review: none
columns:
  - kind: text
    id: tx
    title: Diagram
    items:
      - { id: body, body: true, title: 'Transfer from hospital for poor growth under six months' }
  - { kind: evidence, id: ev, title: Recommendations }
links: []
---

```mermaid
flowchart TD
  start["Infant under 6 months in hospital<br/>because of poor growth"] --> stable{"No danger signs for<br/>at least 48 hours?"}
  stable -->|no| stay(["Continue inpatient care<br/>and reassess"])
  stable -->|yes| illness{"Acute illness resolved<br/>and any nutritional<br/>oedema improving?"}
  illness -->|no| stay
  illness -->|yes| weight{"Good appetite and<br/>satisfactory gain for<br/>at least 2–3 days?"}
  weight -->|no| stay
  weight -->|yes| plan["Check immunisations, referrals<br/>and support for the caregiver"]
  plan --> ready{"Follow-up arranged?"}
  ready -->|no| fill(["Address gaps before transfer"])
  ready -->|yes| out["Transfer to outpatient care"]
  out --> review(["Review growth and feeding"])
  click review "/diagrams/infant-growth-follow-up"
```

Document weight gain on exclusive breastfeeding or replacement feeding. Make every effort to refer longer-term medical problems linked to nutrition. Check routine care for the infant and arrange any needed physical, mental health or social support for the caregiver.
