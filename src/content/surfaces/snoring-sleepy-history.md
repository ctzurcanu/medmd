---
title: 'Snores and sleepy by day: what to ask'
license: us-public-domain
diagram:
  summary: 'Four STOP questions; bring the bed partner.'
  topic: Lungs and breathing
  anamnesis: Asking about a symptom
  status: draft
  drafted: 2026-12-29
  conditions: [{ name: 'Sleep apnea, obstructive' }, { name: 'Snoring' }]
  specialties: [Pulmonology, General practice, Otorhinolaryngology]
  systems: [Respiratory system, Nervous system]
  stages: [Diagnosis]
  patients: [Adults]
  boxes:
    s: [va-sleep-2025/stop]
    t: [va-sleep-2025/stop]
    o: [va-sleep-2025/sym]
    p_: [va-sleep-2025/stop]
    more_: [va-sleep-2025/risk]
    two: [va-sleep-2025/stop]
    ins_: [va-sleep-2025/ins]
    drive: none
    stop_: none
    test_: none
columns:
  - kind: text
    id: tx
    title: Diagram
    items:
      - { id: body, body: true, title: 'Snores and sleepy by day: what to ask' }
  - { kind: evidence, id: ev, title: Recommendations }
links: []
---

```mermaid
flowchart TD
  s["S: do you snore<br/>loudly?"] --> t["T: tired or sleepy<br/>by day?"]
  t --> o["O: has anyone observed<br/>pauses, or gasping?"]
  o --> p_["P: high blood pressure,<br/>hard to treat?"]
  p_ --> drive{"Ever nodded off<br/>at the wheel?"}
  drive -->|yes| stop_["No driving until<br/>checked"]
  drive -->|no| two
  stop_ --> two{"Two or<br/>more yes?"}
  two -->|yes| test_["High risk:<br/>sleep test"]
  two -->|no| more_["Over 50, heavy, thick neck, after<br/>menopause, in the family?"]
  more_ -->|several| test_
  more_ -->|none| ins_["Awake 3 nights a week for 3 months?<br/>That is insomnia"]
  click test_ "/diagrams/sleep-apnoea"
  click ins_ "/diagrams/insomnia-history"
```

Point at a box to see the recommendation behind it.

The driving question and advice are general knowledge; follow the rules of your country.
