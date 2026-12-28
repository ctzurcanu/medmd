---
title: 'Earache: what to ask'
license: cc-by-4.0
diagram:
  summary: 'Water, cotton buds, discharge, hearing.'
  topic: Skin and allergy
  anamnesis: Asking about a symptom
  status: draft
  drafted: 2026-12-28
  conditions: [{ name: 'Earache' }, { name: 'Otitis externa' }]
  specialties: [Otorhinolaryngology, General practice, Paediatrics]
  systems: [Sense organs]
  stages: [Diagnosis]
  patients: [Adults, Children]
  boxes:
    press: [aku-ent-2026/ear1]
    wat: [aku-ent-2026/ear2]
    out_: [aku-ent-2026/ear1]
    hear: [aku-ent-2026/ear1]
    start: none
    bad: none
    em: none
    cold: none
    dia_: none
    spec: none
    mid: none
    oth: none
columns:
  - kind: text
    id: tx
    title: Diagram
    items:
      - { id: body, body: true, title: 'Earache: what to ask' }
  - { kind: evidence, id: ev, title: Recommendations }
links: []
---

```mermaid
flowchart TD
  start["Earache"] --> bad{"Swelling behind the ear, crooked<br/>face, very ill, stiff neck?"}
  bad -->|yes| em["Emergency"]
  bad -->|no| press{"Hurts when you pull the ear<br/>or press in front of it?"}
  press -->|yes| wat["Swimming? Cotton buds, hearing aid?<br/>Eczema? Itching?"]
  press -->|no| cold["A cold and fever before?<br/>Small child?"]
  wat --> dia_{"Diabetes or weak defences,<br/>and pain at night?"}
  dia_ -->|yes| spec["Specialist today: the bone<br/>may be infected"]
  dia_ -->|no| out_["Outer ear: drops,<br/>keep dry"]
  cold --> mid["Middle ear: look<br/>at the eardrum"]
  mid --> hear["Discharge or worse<br/>hearing? Ear normal?"]
  out_ --> hear
  hear --> oth["Normal ear: think of teeth,<br/>jaw, throat, neck"]
```

Point at a box to see the recommendation behind it.

From the source come pain on pressing, itching, discharge, hearing, water and objects in the ear. The warning signs and the other causes are general knowledge.
