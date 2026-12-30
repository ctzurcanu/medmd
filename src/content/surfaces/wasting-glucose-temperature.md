---
title: 'Low glucose or temperature in a severely wasted child'
license: cc-by-nc-sa-3.0-igo
diagram:
  summary: 'Emergency care for a cold child or one with low blood glucose at 6–59 months and how to decide on admission.'
  topic: 'Children and adolescents'
  status: draft
  drafted: 2026-12-30
  conditions: [{ name: 'Wasting' }, { name: 'Hypoglycaemia' }, { name: 'Hypothermia' }]
  specialties: [Paediatrics, Emergency medicine]
  systems: [Whole body]
  stages: [Diagnosis, Treatment]
  patients: [Infants, Children]
  boxes:
    start: [who-wasting-2023/B1, who-wasting-2023/B2-metabolic]
    low: [who-wasting-2023/B2-metabolic]
    urgent: [who-bec-2018/glucose-urgent]
    glucose: [who-bec-2018/glucose-urgent, who-wasting-2023/B2-metabolic]
    cold: [who-wasting-2023/B2-metabolic]
    heat: [who-bec-2018/warm-child]
    admit: [who-wasting-2023/B2-metabolic, who-wasting-2023/B2a]
    still: [who-wasting-2023/B2-metabolic]
    full: [who-wasting-2023/B2b, who-wasting-2023/B2-metabolic]
    triage: none
columns:
  - kind: text
    id: tx
    title: Diagram
    items:
      - { id: body, body: true, title: 'Low glucose or temperature in a severely wasted child' }
  - { kind: evidence, id: ev, title: Recommendations }
links: []
---

```mermaid
flowchart TD
  start["Severe wasting or nutritional oedema<br/>Check glucose and temperature now"] --> low{"Hypoglycaemia?"}
  low -->|yes| urgent["Give glucose immediately<br/>Use IV glucose if possible<br/>when swallowing is unsafe"]
  urgent --> glucose["Recheck glucose and assess<br/>the cause even if it corrects"]
  start --> cold{"Hypothermia?"}
  cold -->|yes| heat["Dry, remove wet clothes and<br/>warm with blankets<br/>Keep the airway clear"]
  heat --> admit(["Refer and admit urgently<br/>Continue emergency care"])
  glucose --> still{"Low glucose persists?"}
  still -->|yes| admit
  still -->|no| full["If temperature is normal,<br/>assess in depth for other<br/>admission criteria"]
  low -->|no| cold
  cold -->|no and glucose normal| triage
  full --> triage(["Review full triage criteria"])
  click triage "/diagrams/severe-wasting-triage"
```

Address both problems in parallel and give any urgent finding priority. Use the paediatric emergency protocol for glucose. Avoid oral intake in a child with impaired consciousness. Hypothermia alone warrants admission. For an infant needing warmth, keep the nose and mouth uncovered.
