---
title: 'Burn: first aid'
license: cc-by-nc-4.0
diagram:
  summary: 'Cool it with water, soon and long enough.'
  topic: Emergencies and surgery
  status: draft
  drafted: 2026-12-27
  conditions: [{ name: 'Burns' }]
  specialties: [Emergency medicine, General practice]
  systems: [Skin]
  stages: [Treatment]
  patients: [Adults, Children]
  boxes:
    start: [burn2-2024/off]
    cool: [burn2-2024/cool]
    wat: [burn2-2024/temp]
    run: [burn2-2024/temp]
    wet: [burn2-2024/temp]
    cov: none
    bad: none
    hos: none
    home: none
columns:
  - kind: text
    id: tx
    title: Diagram
    items:
      - { id: body, body: true, title: 'Burn: first aid' }
  - { kind: evidence, id: ev, title: Recommendations }
links: []
---

```mermaid
flowchart TD
  start["Burn: away from the heat, take off<br/>clothes and rings"] --> cool{"Less than<br/>3 hours ago?"}
  cool -->|yes| wat{"Running water?"}
  wat -->|yes| run["12–25 °C for at<br/>least 20 minutes"]
  wat -->|no| wet["Wet towels"]
  cool -->|no| cov["Cover with a<br/>clean dressing"]
  run --> cov
  wet --> cov
  cov --> bad{"Large, deep, face, hands,<br/>genitals, or a baby?"}
  bad -->|yes| hos["Hospital"]
  bad -->|no| home["Care at home;<br/>keep clean"]
```

Point at a box to see the recommendation behind it.

No ice, butter or toothpaste. Covering, the reasons for hospital, and this last advice are general knowledge. Keep small children warm while cooling. For the hospital phase see [burns: the first day](../burns-first-day/).
