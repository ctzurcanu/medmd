---
title: 'Asthma: what to ask at each visit'
license: us-public-domain
diagram:
  summary: 'Nights, triggers, inhaler, and past attacks.'
  topic: Lungs and breathing
  anamnesis: Asking about a symptom
  status: draft
  drafted: 2026-12-29
  conditions: [{ name: 'Asthma' }]
  specialties: [Pulmonology, General practice]
  systems: [Respiratory system]
  stages: [Follow-up]
  patients: [Adults, Children]
  boxes:
    night: [va-asthma-2025/pat]
    reliever: [va-asthma-2025/act]
    show: [va-asthma-2025/use]
    trig_: [va-asthma-2025/trig]
    job: [va-asthma-2025/risk]
    nose_: [va-asthma-2025/co]
    hosp_: [va-asthma-2025/hosp]
    ok_: none
    plan_: none
columns:
  - kind: text
    id: tx
    title: Diagram
    items:
      - { id: body, body: true, title: 'Asthma: what to ask at each visit' }
  - { kind: evidence, id: ev, title: Recommendations }
  - kind: anatomy
    id: an
    title: Anatomy
    items:
      - { id: lungs, label: Lungs, latin: 'pulmones', select: ['TA98PULMONARY:male:whole'], view: front }
links:
  - { from: 'box:night', to: lungs, type: shown-on-body }
---

```mermaid
flowchart TD
  night["Wake at night? Stop at play,<br/>sport or work?"] --> reliever["How often do you need<br/>the blue inhaler?"]
  reliever --> ok_{"Well<br/>controlled?"}
  ok_ -->|yes| hosp_
  ok_ -->|no| show["Do you take the daily one?<br/>Show me how"]
  show --> trig_["What sets it off: cold air, sport,<br/>laughing, dust, animals?"]
  trig_ --> job["Smoke at home? Better on holidays<br/>or away from work?"]
  job --> nose_["Blocked nose, heartburn,<br/>snoring, low mood?"]
  nose_ --> hosp_["Ever in hospital or intensive care?<br/>Cortisone tablets this year?"]
  hosp_ --> plan_["Written plan<br/>for an attack"]
  click job "/diagrams/work-and-lungs-history"
  click plan_ "/diagrams/asthma-adults"
```

Point at a box to see the recommendation behind it.

The question on holidays, cortisone tablets and the plan are general knowledge.
