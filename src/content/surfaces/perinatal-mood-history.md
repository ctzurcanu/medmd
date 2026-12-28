---
title: 'Mood in pregnancy and after birth: what to ask'
license: cc-by-nc-sa-4.0
diagram:
  summary: 'Mother and baby, both.'
  topic: Pregnancy and newborn
  anamnesis: Mental health questions
  status: draft
  drafted: 2026-12-28
  conditions: [{ name: 'Depression, postpartum' }, { name: 'Pregnancy' }]
  specialties: [Psychiatry, Obstetrics]
  systems: [Nervous system, Reproductive system]
  stages: [Screening, Diagnosis]
  patients: [Pregnant women, Women]
  boxes:
    start: [ips-perinatal-2022/priv]
    who: [ips-perinatal-2022/who]
    more: none
    preg: [ips-perinatal-2022/preg]
    past: [ips-perinatal-2022/past, ips-perinatal-2022/med]
    viol: [ips-perinatal-2022/viol]
    sui: [ips-perinatal-2022/sui]
    baby: [ips-perinatal-2022/inf]
    hosp: [ips-perinatal-2022/hosp]
    plan: none
columns:
  - kind: text
    id: tx
    title: Diagram
    items:
      - { id: body, body: true, title: 'Mood in pregnancy and after birth: what to ask' }
  - { kind: evidence, id: ev, title: Recommendations }
links: []
---

```mermaid
flowchart TD
  start["Alone with her,<br/>without hurry"] --> who{"Past month: down or hopeless,<br/>or no joy in things?"}
  who -->|no| more["Ask again at the<br/>next visits"]
  who -->|yes| preg["Was it planned, wanted? Worries about<br/>the baby? Earlier losses, hard births?"]
  preg --> past["Ill in this way before, or in the family?<br/>Medicines stopped? Thyroid?"]
  past --> viol["Who helps at home? Is anyone hurting<br/>you? Alcohol, drugs?"]
  viol --> sui{"Thoughts of<br/>ending your life?"}
  sui -->|no| baby{"Frightening thoughts about the baby,<br/>voices, no sleep for days?"}
  sui -->|yes| hosp["Specialist now; do not leave<br/>mother and baby alone"]
  baby -->|yes| hosp
  baby -->|no| plan["Treatment that fits pregnancy<br/>and breastfeeding"]
```

Point at a box to see the recommendation behind it.

Asking again, sleepless days as a sign and the last step are general knowledge.
