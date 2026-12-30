---
title: "Early assessment after perinatal asphyxia"
license: za-ndoh
diagram:
  summary: "Recognise neurological and other organ complications during urgent neonatal evaluation."
  topic: Pregnancy and newborn
  status: draft
  drafted: 2026-12-30
  conditions: [{"name": "Hypoxic-ischaemic encephalopathy"}]
  specialties: ["Neonatology", "Cardiology"]
  systems: ["Nervous system", "Whole body"]
  stages: ["Diagnosis"]
  patients: ["Newborns"]
  boxes:
    n0: ["za-paediatric-2026/newborn-post-asphyxia-review-1"]
    n1: ["za-paediatric-2026/newborn-post-asphyxia-review-2"]
    n2: ["za-paediatric-2026/newborn-post-asphyxia-review-3"]
    n3: ["za-paediatric-2026/newborn-post-asphyxia-review-4"]
    n4: ["za-paediatric-2026/newborn-post-asphyxia-review-5"]
    n5: ["za-paediatric-2026/newborn-post-asphyxia-review-6"]
    n6: ["za-paediatric-2026/newborn-post-asphyxia-review-7"]
columns:
  - kind: text
    id: tx
    title: Diagram
    items:
      - { id: body, body: true, title: "Early assessment after perinatal asphyxia" }
  - { kind: evidence, id: ev, title: Recommendations }
links: []
---

```mermaid
flowchart TD
    n0["Newborn after suspected<br/>perinatal hypoxia. Obtain<br/>immediate neonatal specialist<br/>evaluation"]
    n1["Review resuscitation duration,<br/>Apgar scores and blood gas<br/>results"]
    n2["Assess tone, consciousness and<br/>seizures. Use modified Sarnat<br/>staging and brain monitoring<br/>where available"]
    n3{"Evidence of encephalopathy?"}
    n4["Escalate promptly for<br/>time-sensitive specialist<br/>management"]
    n5["Monitor breathing, circulation,<br/>urine output, glucose,<br/>minerals, acid–base balance and<br/>temperature"]
    n6["Reassess for evolving<br/>neurological, kidney,<br/>gastrointestinal and clotting<br/>complications"]
    n0 --> n1
    n1 --> n2
    n2 --> n3
    n3 -->|"Yes"| n4
    n3 -->|"No or uncertain"| n5
    n4 --> n5
    n5 --> n6
```

Adapted for free, non-profit use from chapter 19 of the South African National Department of Health’s *Paediatric Hospital Level Standard Treatment Guidelines*, July 2026 update. Apply the local neonatal protocol and involve the treating neonatal team.
