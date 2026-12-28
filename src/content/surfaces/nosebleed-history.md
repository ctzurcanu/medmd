---
title: 'Nosebleed: what to ask'
license: cc-by-4.0
diagram:
  summary: 'While someone presses the nose.'
  topic: Blood
  anamnesis: Asking about a symptom
  status: draft
  drafted: 2026-12-28
  conditions: [{ name: 'Epistaxis' }]
  specialties: [Otorhinolaryngology, General practice, Emergency medicine]
  systems: [Respiratory system]
  stages: [Diagnosis]
  patients: [Adults, Children]
  boxes:
    much: [aku-ent-2026/nb1]
    em: [aku-ent-2026/nb1]
    why: [aku-ent-2026/nb2, aku-ent-2026/nb3]
    dis: [aku-ent-2026/nb2]
    test_: [aku-ent-2026/nb4]
    tips: [aku-ent-2026/nb3]
    start: none
    med: none
    easy: none
columns:
  - kind: text
    id: tx
    title: Diagram
    items:
      - { id: body, body: true, title: 'Nosebleed: what to ask' }
  - { kind: evidence, id: ev, title: Recommendations }
  - kind: anatomy
    id: an
    title: Anatomy
    items:
      - { id: nose, label: Lining of the nose, latin: 'tunica mucosa nasi', select: ['ZA:Mucosa of nasal cavity'], view: front }
links:
  - { from: 'box:start', to: nose, type: shown-on-body }
---

```mermaid
flowchart TD
  start["Sit, lean forward, press the soft<br/>part of the nose; ask meanwhile"] --> much{"Heavy, vomits blood, dizzy,<br/>confused, faint?"}
  much -->|yes| em["Emergency"]
  much -->|no| why["Injury, operation, picking, dry air,<br/>nose sprays, drugs through the nose?"]
  why --> med["Blood thinners<br/>or aspirin?"]
  med --> dis["Liver, kidneys, high pressure?<br/>How often does it happen?"]
  dis --> easy{"Bruises, heavy periods,<br/>bleeders in the family?"}
  easy -->|yes| test_["Blood count and<br/>clotting tests"]
  easy -->|no| tips["Moist air, ointment, do not pick,<br/>blow gently"]
  click easy "/diagrams/bleeding-history"
```

Point at a box to see the recommendation behind it.

The first box, medicines, pressure, the ointment and the family question are general knowledge. Always one-sided bleeding with a blocked nose needs a specialist.
