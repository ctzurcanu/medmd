---
title: 'Fever in a child: questions and danger signs'
license: cc-by-4.0
diagram:
  summary: 'What to ask the parents, and when to refer at once.'
  topic: Children and adolescents
  anamnesis: Warning signs
  status: draft
  drafted: 2026-12-28
  conditions: [{ name: 'Fever' }]
  specialties: [Paediatrics, General practice]
  systems: [Immune system]
  stages: [Diagnosis]
  patients: [Children]
  boxes:
    start: none
    q1: [ssa-fever-2021/age]
    q2: [ssa-fever-2021/beh, ssa-fever-2021/br]
    q3: [ssa-fever-2021/eat, ssa-fever-2021/dry]
    q4: [ssa-fever-2021/long, ssa-fever-2021/ur]
    ref: [ssa-fever-2021/age, ssa-fever-2021/beh, ssa-fever-2021/br, ssa-fever-2021/eat, ssa-fever-2021/dry, ssa-fever-2021/long, ssa-fever-2021/ur]
    ask: [ssa-fever-2021/ask]
    mal: [ssa-fever-2021/ask]
    tst: none
    adv: none
columns:
  - kind: text
    id: tx
    title: Diagram
    items:
      - { id: body, body: true, title: 'Fever in a child: questions and danger signs' }
  - { kind: evidence, id: ev, title: Recommendations }
links: []
---

```mermaid
flowchart TD
  start["Child with<br/>fever"] --> q1{"Under<br/>3 months?"}
  q1 -->|yes| ref["To a doctor<br/>at once"]
  q1 -->|no| q2{"Drowsy, cries without end, breathes badly,<br/>convulsion, rash that does not fade?"}
  q2 -->|yes| ref
  q2 -->|no| q3{"Does not drink, vomits all the<br/>time, dry, no tears?"}
  q3 -->|yes| ref
  q3 -->|no| q4{"Over 2 days, over 40 °C, dark or painful<br/>urine, swollen joint?"}
  q4 -->|yes| ref
  q4 -->|no| ask["Since when, other signs, vaccines, antibiotics,<br/>who else is ill, earlier illnesses?"]
  ask --> mal{"Malaria area or<br/>travel?"}
  mal -->|yes| tst["Malaria test<br/>today"]
  mal -->|no| adv["Explain the danger signs;<br/>see again if it lasts"]
```

Point at a box to see the recommendation behind it.

The malaria test on the same day and the last advice are general knowledge. See also [fever in children](../fever-children/).
