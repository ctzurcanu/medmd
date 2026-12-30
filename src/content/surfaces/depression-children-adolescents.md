---
title: "Depression before age 18 and the role of antidepressants"
license: cc-by-nc-sa-3.0-igo
diagram:
  summary: "When to involve a specialist for moderate or severe depression and what to monitor if treatment changes."
  topic: Children and adolescents
  status: draft
  drafted: 2026-12-30
  conditions: [{ name: "Depression" }]
  specialties: [Paediatrics, Psychiatry, General practice]
  systems: [Nervous system, Mental health]
  stages: [Treatment, Follow-up]
  patients: [Children, Adolescents]
  boxes:
    start: [who-mhgap-2023/CAMH4.2, who-mhgap-2023/CAMH4.3]
    age: [who-mhgap-2023/CAMH4.2, who-mhgap-2023/CAMH4.3]
    young: [who-mhgap-2023/CAMH4.2, who-mhgap-2023/CAMH4.2-context]
    therapy: [who-mhgap-2023/CAMH4.3]
    response: [who-mhgap-2023/CAMH4.3]
    review: [who-mhgap-2023/CAMH4.3-plan]
    refer: [who-mhgap-2023/CAMH4.3]
    weigh: [who-mhgap-2023/CAMH4.3-plan]
    plan: [who-mhgap-2023/CAMH4.3, who-mhgap-2023/CAMH4.3-plan]
    watch: [who-mhgap-2023/CAMH4.3-monitor]
    specialist: [who-mhgap-2023/CAMH4.3-monitor]
columns:
  - kind: text
    id: tx
    title: Diagram
    items:
      - { id: body, body: true, title: "Depression before age 18 and the role of antidepressants" }
  - { kind: evidence, id: ev, title: Recommendations }
  - kind: anatomy
    id: an
    title: Anatomy
    items:
      - { id: brain, label: Brain, select: ['ZA:collection:Brain'], view: side }
links:
  - { from: 'box:start', to: brain, type: shown-on-body }
---

```mermaid
flowchart TD
  start["Moderate or severe depression<br/>in a child or adolescent"] --> age{"Age?"}
  age -->|12 or younger| young["Enable psychotherapy.<br/>WHO advises against<br/>antidepressants at this age"]
  age -->|13 to 17| therapy["Provide psychosocial care,<br/>including access to psychotherapy"]
  therapy --> response{"Has care helped enough?"}
  response -->|yes| review["Review goals and care plans<br/>regularly with the adolescent"]
  response -->|no| refer["Offer specialist assessment"]
  refer --> weigh["Discuss benefits and suicide risk<br/>with the adolescent and,<br/>as appropriate, carers"]
  weigh --> plan{"Add fluoxetine to therapy<br/>by shared decision?"}
  plan -->|no| review
  plan -->|yes| watch["Closely monitor response,<br/>side effects and suicidal<br/>thoughts or behaviour"]
  watch --> specialist["Specialist reviews the plan<br/>at least annually"]
```

Point at a box to see its supporting recommendation.

Any plan that includes fluoxetine must also address social and environmental risks. This diagram covers treatment decisions after assessment. It does not cover emergency care.
