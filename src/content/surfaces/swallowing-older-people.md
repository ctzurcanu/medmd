---
title: 'Does eating still go well?'
license: cc-by-nc-4.0
diagram:
  summary: 'Coughing at table is not just old age.'
  topic: Digestive system
  anamnesis: Older people
  status: draft
  drafted: 2026-12-28
  conditions: [{ name: 'Deglutition disorders' }, { name: 'Aged' }]
  specialties: [Geriatrics, Neurology, Otorhinolaryngology, General practice]
  systems: [Digestive system]
  stages: [Screening, Diagnosis]
  patients: [Older people]
  boxes:
    start: [tr-dysphagia-2022/who]
    risk_: [tr-dysphagia-2022/risk]
    sign_: [tr-dysphagia-2022/sign]
    stuck: [tr-dysphagia-2022/gullet]
    wet: [tr-dysphagia-2022/sign]
    test_: [tr-dysphagia-2022/tool]
    again: [tr-dysphagia-2022/who]
    scope: none
    pneu: none
    soon: none
    adj: none
columns:
  - kind: text
    id: tx
    title: Diagram
    items:
      - { id: body, body: true, title: 'Does eating still go well?' }
  - { kind: evidence, id: ev, title: Recommendations }
  - kind: anatomy
    id: an
    title: Anatomy
    items:
      - { id: gullet, label: Gullet, latin: 'oesophagus', select: ['ZA:Oesophagus'] }
links:
  - { from: 'box:scope', to: gullet, type: shown-on-body }
---

```mermaid
flowchart TD
  start["80 or older, or 65<br/>with a risk"] --> risk_["Stroke, Parkinson, memory loss, radiation<br/>of the neck, very frail?"]
  risk_ --> sign_["Meals longer, softer food, food<br/>left in the mouth, thinner?"]
  sign_ --> wet{"Cough, choking or wet voice<br/>when eating or drinking?"}
  wet -->|yes| test_["EAT-10 questions, swallowing<br/>test by a specialist"]
  wet -->|no| stuck{"Stuck behind the<br/>breastbone, or painful?"}
  stuck -->|yes| scope["Look into<br/>the gullet"]
  stuck -->|no| again["Ask again<br/>next year"]
  test_ --> pneu{"Pneumonia again<br/>and again?"}
  pneu -->|yes| soon["Soon: food may be<br/>going into the lungs"]
  pneu -->|no| adj["Safer posture, food<br/>and drink"]
  click scope "/diagrams/swallowing-trouble-history"
```

Point at a box to see the recommendation behind it.

Parkinson as an example, looking into the gullet and the last two steps are general knowledge.
