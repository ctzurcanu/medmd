---
title: 'Dengue, chikungunya or Zika?'
license: cc-by-nc-sa-3.0-igo
diagram:
  summary: 'Telling three mosquito fevers apart.'
  topic: Infections
  status: draft
  drafted: 2026-12-27
  conditions: [{ name: 'Dengue' }, { name: 'Chikungunya' }, { name: 'Zika' }]
  specialties: [Infectious diseases, General practice]
  systems: [Immune system, Skin]
  stages: [Diagnosis]
  patients: [Adults, Children]
  boxes:
    start: [paho-arbo/a, paho-arbo/g]
    warn: [paho-arbo/b]
    hosp: [paho-arbo/b]
    sign: [paho-arbo/a]
    chi: [paho-arbo/a]
    zik: [paho-arbo/a, paho-arbo/i]
    den: [paho-arbo/a, paho-arbo/c]
    sex: [paho-arbo/i]
columns:
  - kind: text
    id: tx
    title: Diagram
    items:
      - { id: body, body: true, title: 'Dengue, chikungunya or Zika?' }
  - { kind: evidence, id: ev, title: Recommendations }
links: []
---

```mermaid
flowchart TD
  start["Fever and rash after mosquito bites:<br/>paracetamol, not ibuprofen"] --> warn{"Warning sign,<br/>pregnant, very ill?"}
  warn -->|yes| hosp["Hospital"]
  warn -->|no| sign{"What stands out?"}
  sign -->|swollen painful joints| chi["Chikungunya<br/>more likely"]
  sign -->|itching, little fever| zik["Zika more likely"]
  sign -->|low platelets, headache| den["Dengue more likely:<br/>drink a lot"]
  zik --> sex["Condoms; go on<br/>breastfeeding"]
```

Point at a box to see the recommendation behind it.

Treat as dengue until it is excluded, because it is the most dangerous (general knowledge); "little fever" in Zika is general knowledge too. See [dengue groups](../dengue-groups/).
