---
title: "Newborn observation after opioid exposure"
license: cc-by-4.0
diagram:
  summary: "Plan neonatal observation and longer-term developmental care for babies born to mothers with opioid use disorder."
  topic: Pregnancy and newborn
  status: draft
  drafted: 2026-12-30
  conditions: [{"name": "Neonatal opioid withdrawal"}]
  specialties: ["Neonatology", "Paediatrics"]
  systems: ["Nervous system"]
  stages: ["Diagnosis", "Follow-up"]
  patients: ["Newborns"]
  boxes:
    n0: ["nz-ost-2025/observe"]
    n1: ["nz-ost-2025/observe"]
    n2: ["nz-ost-2025/severity"]
    n3: ["nz-ost-2025/observe"]
    n4: ["nz-ost-2025/severity"]
columns:
  - kind: text
    id: tx
    title: Diagram
    items:
      - { id: body, body: true, title: "Newborn observation after opioid exposure" }
  - { kind: evidence, id: ev, title: Recommendations }
links: []
---

```mermaid
flowchart TD
    n0["Alert the maternity team and<br/>explain possible withdrawal to<br/>the family"]
    n1{"Monitor every exposed infant.<br/>Signs of withdrawal?"}
    n2["Neonatal staff assess severity<br/>with a validated tool"]
    n3["Continue surveillance. Symptoms<br/>can first appear at 7–14 days"]
    n4["Arrange paediatric<br/>developmental follow-up where<br/>possible"]
    n0 --> n1
    n1 -->|"Present"| n2
    n1 -->|"Absent initially"| n3
    n2 --> n4
    n3 --> n4
```

The range for symptom onset does not specify the duration of a hospital stay.

Adapted from Te Pou (2025), [New Zealand Practice Guidelines for Opioid Substitution Treatment](https://www.health.govt.nz/publications/new-zealand-practice-guidelines-for-opioid-substitution-treatment-2025), Wellington, Ministry of Health. These decisions apply to New Zealand services.
