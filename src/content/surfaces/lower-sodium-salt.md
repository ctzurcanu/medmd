---
title: 'Potassium-containing salt substitutes'
license: cc-by-nc-sa-3.0-igo
diagram:
  summary: 'Who falls within WHO’s conditional recommendation for replacing regular table salt.'
  topic: 'Metabolism and weight'
  status: draft
  drafted: 2026-12-30
  conditions: [{ name: 'Hypertension' }, { name: 'Cardiovascular disease' }]
  specialties: [General practice, Nutrition]
  systems: [Cardiovascular system]
  stages: [Prevention]
  patients: [Children, Adults]
  boxes:
    start: [who-salt-2025/sodium]
    use: [who-salt-2025/replace]
    skip: [who-salt-2025/sodium]
    group: [who-salt-2025/limits]
    outside: [who-salt-2025/limits]
    safe: [who-salt-2025/limits]
    clinical: [who-salt-2025/limits]
    consider: [who-salt-2025/replace]
columns:
  - kind: text
    id: tx
    title: Diagram
    items:
      - { id: body, body: true, title: 'Potassium-containing salt substitutes' }
  - { kind: evidence, id: ev, title: Recommendations }
links: []
---

```mermaid
flowchart TD
  start["Reduce added salt first"] --> use{"Still using table salt?"}
  use -->|no| skip(["Keep added salt low"])
  use -->|yes| group{"Adult and not pregnant?"}
  group -->|no| outside(["Outside this recommendation<br/>Continue sodium reduction"])
  group -->|yes| safe{"Kidney impairment<br/>or a reason to retain<br/>potassium?"}
  safe -->|yes or uncertain| clinical(["Seek individual advice before<br/>using potassium-based salt"])
  safe -->|no| consider(["Consider replacing regular salt<br/>with lower-sodium salt<br/>containing potassium"])
```

Check conditions and medications that may reduce potassium excretion. The substitution advice is about salt added at the table or during cooking. It does not remove the need to address sodium from other foods.
