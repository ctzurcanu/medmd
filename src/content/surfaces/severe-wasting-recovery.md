---
title: 'Completing treatment for severe wasting or oedema'
license: cc-by-nc-sa-3.0-igo
diagram:
  summary: 'Which recovery measures need to hold over two visits and when to arrange a clinical review.'
  topic: Children and adolescents
  status: draft
  drafted: 2026-12-30
  conditions: [{ name: 'Malnutrition' }, { name: 'Wasting' }, { name: 'Oedema' }]
  specialties: [Paediatrics, Nutrition]
  systems: [Whole body]
  stages: [Treatment, Follow-up]
  patients: [Infants, Children]
  boxes:
    start: [who-wasting-2023/B5a, who-wasting-2023/B5bc]
    weight: [who-wasting-2023/B5a]
    arm: [who-wasting-2023/B5a]
    oedema: [who-wasting-2023/B5a]
    review: [who-wasting-2023/B5-remarks]
    waitMore: [who-wasting-2023/B5a, who-wasting-2023/B5bc]
    safe: [who-wasting-2023/B5-remarks]
    needs: [who-wasting-2023/B5bc]
    connect: [who-wasting-2023/B5bc]
    finish: [who-wasting-2023/B5a, who-wasting-2023/B5bc, who-wasting-2023/B5-remarks]
    check: [who-wasting-2023/B5-remarks]
columns:
  - kind: text
    id: tx
    title: Diagram
    items:
      - { id: body, body: true, title: 'Completing treatment for severe wasting or oedema' }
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
  start["Ages 6–59 months after severe<br/>wasting or nutritional oedema.<br/>Check the last two visits"] --> oedema{"No nutritional oedema<br/>at both visits?"}
  oedema -->|no| waitMore(["Continue care and reassess"])
  oedema -->|yes| weight{"Weight-for-length or height<br/>z-score ≥ −2 at both?"}
  weight -->|no| review{"Both met entry criteria<br/>but only one recovered<br/>after prolonged care?"}
  weight -->|yes| arm{"Mid-upper arm<br/>circumference ≥ 125 mm<br/>at both visits?"}
  arm -->|no| review
  review -->|no| waitMore
  review -->|yes| safe{"Clinician judges<br/>exit safe?"}
  safe -->|no| waitMore
  safe -->|yes| needs{"Ongoing medical and<br/>social needs addressed?"}
  arm -->|yes| needs
  needs -->|no| connect(["Arrange referrals and<br/>complete outpatient support"])
  needs -->|yes| finish["May finish nutritional treatment"]
  finish --> check(["Review within one month"])
```

Check mid-upper arm circumference and the WHO weight-for-length or weight-for-height z-score at each visit. Do not use absolute or percentage weight gain to decide when to end treatment.

If both measurements met admission criteria and only one recovers after prolonged treatment, a clinician familiar with the child should assess whether ending treatment is safe. For ongoing medical or social needs, arrange referrals and ensure the outpatient programme has done all it can before treatment ends.
