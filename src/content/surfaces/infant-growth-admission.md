---
title: 'Poor growth under six months and hospital admission'
license: cc-by-nc-sa-3.0-igo
diagram:
  summary: 'Which findings require admission and when an infant needs a fuller assessment before outpatient care.'
  topic: 'Children and adolescents'
  status: draft
  drafted: 2026-12-30
  conditions: [{ name: 'Growth disorders' }, { name: 'Malnutrition' }]
  specialties: [Paediatrics, Nutrition]
  systems: [Whole body]
  stages: [Diagnosis, Treatment]
  patients: [Infants]
  boxes:
    start: [who-wasting-2023/A2a]
    urgent: [who-wasting-2023/A2a]
    admit: [who-wasting-2023/A2a]
    loss: [who-wasting-2023/A2a]
    size: [who-wasting-2023/A2b-size]
    concern: [who-wasting-2023/A2b-care]
    assess: [who-wasting-2023/A2b-care, who-wasting-2023/A2b-size]
    need: [who-wasting-2023/A2c]
    out: [who-wasting-2023/A2c, who-wasting-2023/8.7]
    follow: none
columns:
  - kind: text
    id: tx
    title: Diagram
    items:
      - { id: body, body: true, title: 'Poor growth under six months and hospital admission' }
  - { kind: evidence, id: ev, title: Recommendations }
  - kind: anatomy
    id: an
    title: Anatomy
    items:
      - { id: arm, label: 'Upper arm (biceps)', select: ['TA98MAJORMUSCLE:A04.6.02.013'], view: front }
links:
  - { from: 'box:size', to: arm, type: shown-on-body }
---

```mermaid
flowchart TD
  start["Infant under 6 months<br/>at risk of poor growth"] --> urgent{"Danger sign or severe<br/>acute illness?"}
  urgent -->|yes| admit(["Refer and admit now"])
  urgent -->|no| loss{"Nutritional oedema<br/>or recent weight loss?"}
  loss -->|yes| admit
  loss -->|no| size{"Growth or arm<br/>measurement concern?"}
  size -->|no| concern{"Medical, feeding or<br/>caregiver concerns?"}
  size -->|yes| assess["Assess in depth"]
  concern -->|yes| assess
  assess --> need{"Needs admission?"}
  need -->|yes| admit
  need -->|no| out["Start outpatient care<br/>Support feeding and monitor weight"]
  concern -->|no| out
  out --> follow(["Plan growth follow-up"])
  click follow "/diagrams/infant-growth-follow-up"
```

For an infant with severe wasting or nutritional oedema managed out of hospital, check weight weekly. Refer for admission if weight stalls or falls during breastfeeding support.

Use Integrated Management of Childhood Illness criteria for danger signs and severe illness. Investigate a weight-for-age z-score below −2, a weight-for-length z-score below −3 or no weight gain on two successive measurements. From six weeks until six months, also investigate a mid-upper arm circumference below 110 mm. Assess feeding technique, illness and the caregiver’s ability to provide safe feeds.
