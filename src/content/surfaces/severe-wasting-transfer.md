---
title: 'Severe wasting and oedema after admission'
license: cc-by-nc-sa-3.0-igo
diagram:
  summary: 'When children aged 6–59 months can continue treatment as outpatients.'
  topic: Children and adolescents
  status: draft
  drafted: 2026-12-30
  conditions: [{ name: 'Malnutrition' }, { name: 'Wasting' }, { name: 'Oedema' }]
  specialties: [Paediatrics, Nutrition]
  systems: [Whole body]
  stages: [Treatment, Follow-up]
  patients: [Infants, Children]
  boxes:
    start: [who-wasting-2023/B4]
    stable: [who-wasting-2023/B3a]
    food: [who-wasting-2023/B3a]
    swelling: [who-wasting-2023/B3a]
    resolved: [who-wasting-2023/B3a]
    weight: [who-wasting-2023/B3a]
    stay: [who-wasting-2023/B3a, who-wasting-2023/B3b]
    follow: [who-wasting-2023/B3a-vi-cd, who-wasting-2023/B4]
    home: [who-wasting-2023/B3a-vi-cd]
    plan: [who-wasting-2023/B3a-vi-cd, who-wasting-2023/B4]
    move: [who-wasting-2023/B3a, who-wasting-2023/B3a-vi-cd]
    finish: none
columns:
  - kind: text
    id: tx
    title: Diagram
    items:
      - { id: body, body: true, title: 'Severe wasting and oedema after admission' }
  - { kind: evidence, id: ev, title: Recommendations }
links: []
---

```mermaid
flowchart TD
  start["Plan follow-up soon after admission<br/>for severe wasting or oedema<br/>at 6–59 months"] --> stable{"Free of danger signs<br/>for at least 24–48 hours?"}
  stable -->|no| stay(["Continue hospital care<br/>and reassess"])
  stable -->|yes| food{"Good appetite and no<br/>further hospital needs?"}
  food -->|no| stay
  food -->|yes| swelling{"Nutritional oedema<br/>at any point?"}
  swelling -->|yes| resolved{"Gone or improving<br/>and below grade +++?"}
  swelling -->|no| weight{"Weight stable<br/>or increasing?"}
  weight -->|no| stay
  resolved -->|no| stay
  weight -->|yes| follow["Pursue referrals for<br/>longer-term problems"]
  resolved -->|yes| follow
  follow --> home{"Home care feasible and<br/>nutrition follow-up arranged?"}
  home -->|no| plan["Address gaps before transfer"]
  home -->|yes| move["Continue treatment<br/>as an outpatient"]
  move --> finish(["Later, check recovery"])
  click finish "/diagrams/severe-wasting-recovery"
```

Use clinical readiness for transfer. WHO sets no minimum arm circumference or weight-for-height threshold at this stage. Check food, safe water, hygiene, household resources and caregiver health. Explain the follow-up plan to the family.
