---
title: "A child may have swallowed take-home opioid medicine"
license: cc-by-4.0
diagram:
  summary: "Recognise an emergency even if early symptoms or characteristic pupil changes are absent."
  topic: Emergencies and surgery
  status: draft
  drafted: 2026-12-30
  conditions: [{"name": "Opioid poisoning"}]
  specialties: ["Paediatrics", "Emergency medicine"]
  systems: ["Respiratory system", "Nervous system"]
  stages: ["Treatment"]
  patients: ["Infants", "Children"]
  boxes:
    n0: ["nz-ost-2025/urgent"]
    n1: ["nz-ost-2025/urgent"]
    n2: ["nz-ost-2025/urgent"]
    n3: ["nz-ost-2025/late"]
    n4: ["nz-ost-2025/late"]
columns:
  - kind: text
    id: tx
    title: Diagram
    items:
      - { id: body, body: true, title: "A child may have swallowed take-home opioid medicine" }
  - { kind: evidence, id: ev, title: Recommendations }
links: []
---

```mermaid
flowchart TD
    n0["Suspected ingestion by a child.<br/>Call emergency services now"]
    n1{"Drowsy, unresponsive or<br/>abnormal breathing?"}
    n2["Follow emergency resuscitation<br/>guidance and consider naloxone"]
    n3["Continue emergency assessment<br/>even if pupils appear normal"]
    n4["Alert emergency staff to the<br/>risk of prolonged respiratory<br/>depression"]
    n0 --> n1
    n1 -->|"Yes"| n2
    n1 -->|"No obvious signs"| n3
    n2 --> n4
    n3 --> n4
```

For immediate clinical recognition of possible methadone or buprenorphine ingestion.

Adapted from Te Pou (2025), [New Zealand Practice Guidelines for Opioid Substitution Treatment](https://www.health.govt.nz/publications/new-zealand-practice-guidelines-for-opioid-substitution-treatment-2025), Wellington, Ministry of Health. These decisions apply to New Zealand services.
