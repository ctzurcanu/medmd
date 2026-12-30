---
title: 'Growth concerns before six months'
license: cc-by-nc-sa-3.0-igo
diagram:
  summary: 'When outpatient visits can be spaced further apart and what to reassess at six months.'
  topic: Children and adolescents
  status: draft
  drafted: 2026-12-30
  conditions: [{ name: 'Growth disorders' }, { name: 'Malnutrition' }]
  specialties: [Paediatrics, Nutrition]
  systems: [Whole body]
  stages: [Follow-up]
  patients: [Infants]
  boxes:
    start: [who-wasting-2023/A4a]
    feed: [who-wasting-2023/A4a]
    gain: [who-wasting-2023/A4a]
    usual: [who-wasting-2023/A4a]
    space: [who-wasting-2023/A4a]
    six: [who-wasting-2023/A4b]
    next: [who-wasting-2023/A4b]
    classify: none
columns:
  - kind: text
    id: tx
    title: Diagram
    items:
      - { id: body, body: true, title: 'Growth concerns before six months' }
  - { kind: evidence, id: ev, title: Recommendations }
links: []
---

```mermaid
flowchart TD
  start["Infant under 6 months at risk of<br/>poor growth, in outpatient care"] --> feed{"Feeding effectively?"}
  feed -->|no| usual["Keep visits at least<br/>as frequent as before"]
  feed -->|yes| gain{"Sustained weight gain<br/>over at least two<br/>consecutive weekly visits?"}
  gain -->|no| usual
  gain -->|yes| space["Consider longer intervals<br/>between visits"]
  space --> six["At 6 months, recheck growth,<br/>nutrition and general health"]
  usual --> six
  six --> next["Decide on follow-up or referral<br/>to services for older infants"]
  six --> classify(["Assess wasting at 6 months"])
  click classify "/diagrams/wasting-classification"
```

This applies to infants already receiving outpatient care. The six-month review applies even if visits became less frequent.
