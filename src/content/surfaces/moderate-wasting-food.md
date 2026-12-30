---
title: 'Food support for moderate wasting'
license: cc-by-nc-sa-3.0-igo
diagram:
  summary: 'Who to prioritise for specially formulated food at 6–59 months, including during a humanitarian crisis.'
  topic: Children and adolescents
  status: draft
  drafted: 2026-12-30
  conditions: [{ name: 'Malnutrition' }, { name: 'Wasting' }]
  specialties: [Paediatrics, Nutrition]
  systems: [Whole body]
  stages: [Treatment]
  patients: [Infants, Children]
  boxes:
    start: [who-wasting-2023/B11, who-wasting-2023/B12]
    crisis: [who-wasting-2023/B14]
    all: [who-wasting-2023/B14]
    arm: [who-wasting-2023/B13]
    age: [who-wasting-2023/B13]
    progress: [who-wasting-2023/B13]
    needs: [who-wasting-2023/B13]
    prioritise: [who-wasting-2023/B13]
    usual: [who-wasting-2023/B11, who-wasting-2023/B12, who-wasting-2023/B13]
columns:
  - kind: text
    id: tx
    title: Diagram
    items:
      - { id: body, body: true, title: 'Food support for moderate wasting' }
  - { kind: evidence, id: ev, title: Recommendations }
  - kind: anatomy
    id: an
    title: Anatomy
    items:
      - { id: brachial, label: 'Upper arm (biceps)', select: ['TA98MAJORMUSCLE:A04.6.02.013'], view: front }
links:
  - { from: 'box:arm', to: brachial, type: shown-on-body }
---

```mermaid
flowchart TD
  start["Moderate wasting at 6–59 months.<br/>Ensure nutrient-dense food and<br/>assess health and family needs"] --> crisis{"Recent or ongoing<br/>humanitarian crisis?"}
  crisis -->|yes| all(["Consider formulated food for all,<br/>plus counselling and<br/>home foods for the family"])
  crisis -->|no| arm{"Mid-upper arm<br/>circumference<br/>115–119 mm?"}
  arm -->|yes| prioritise(["Consider priority for<br/>specially formulated food<br/>alongside counselling"])
  arm -->|no| age{"Under 24 months or<br/>weight-for-age z-score<br/>below −3?"}
  age -->|yes| prioritise
  age -->|no| progress{"No recovery with care,<br/>relapse or previous<br/>severe wasting?"}
  progress -->|yes| prioritise
  progress -->|no| needs{"Relevant chronic illness,<br/>disability or severe<br/>personal hardship?"}
  needs -->|yes| prioritise
  needs -->|no| usual(["Continue individual care<br/>and dietary support"])
```

One risk factor is enough to consider priority. Examples include tuberculosis, a disability affecting nutrition or the loss of a primary caregiver. Address medical and psychosocial problems in every child.
