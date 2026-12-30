---
title: "Recognising a hypercyanotic spell in tetralogy of Fallot"
license: za-ndoh
diagram:
  summary: "Recognise abrupt worsening of cyanosis and arrange specialist assessment even if the spell settles."
  topic: Heart and circulation
  status: draft
  drafted: 2026-12-30
  conditions: [{"name": "Tetralogy of Fallot"}]
  specialties: ["Paediatrics", "Cardiology"]
  systems: ["Cardiovascular system"]
  stages: ["Treatment"]
  patients: ["Children", "Adolescents"]
  boxes:
    n0: ["za-paediatric-2026/fallot-hypercyanotic-spell-1"]
    n1: ["za-paediatric-2026/fallot-hypercyanotic-spell-2"]
    n2: ["za-paediatric-2026/fallot-hypercyanotic-spell-3"]
    n3: ["za-paediatric-2026/fallot-hypercyanotic-spell-4"]
    n4: ["za-paediatric-2026/fallot-hypercyanotic-spell-5"]
    n5: ["za-paediatric-2026/fallot-hypercyanotic-spell-6"]
    n6: ["za-paediatric-2026/fallot-hypercyanotic-spell-7"]
columns:
  - kind: text
    id: tx
    title: Diagram
    items:
      - { id: body, body: true, title: "Recognising a hypercyanotic spell in tetralogy of Fallot" }
  - { kind: evidence, id: ev, title: Recommendations }
links: []
---

```mermaid
flowchart TD
    n0["Child with cyanotic heart<br/>disease and rapidly worsening<br/>cyanosis or distress. The<br/>murmur may become quieter<br/>during crying"]
    n1["Activate emergency care, calm<br/>the child and use a<br/>knee-to-chest position"]
    n2["Provide oxygen and monitor<br/>saturation, heart rate,<br/>breathing and acid-base status"]
    n3["Treat triggers such as<br/>dehydration or fever and<br/>initiate the emergency cardiac<br/>protocol"]
    n4{"Persistent symptoms despite<br/>initial measures?"}
    n5["Escalate immediately for urgent<br/>specialist care"]
    n6["Arrange specialist assessment<br/>after recovery"]
    n0 --> n1
    n1 --> n2
    n2 --> n3
    n3 --> n4
    n4 -->|"Yes"| n5
    n4 -->|"No"| n6
```

Independent, free, non-profit adaptation of the [South African National Department of Health paediatric hospital guidance](https://www.health.gov.za/wp-content/uploads/2026/08/Paediatric-STGs-and-EML-2025-2029-Cycle-Updated-July-2026.pdf). Selected clinical decisions from the 2026 update. Follow local protocols and referral arrangements.
