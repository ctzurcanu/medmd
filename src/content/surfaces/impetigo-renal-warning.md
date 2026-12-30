---
title: "Follow-up of impetigo and renal warning signs"
license: za-ndoh
diagram:
  summary: "Check for persistent infection and possible glomerulonephritis after impetigo."
  topic: Skin and allergy
  status: draft
  drafted: 2026-12-30
  conditions: [{"name": "Impetigo"}, {"name": "Glomerulonephritis"}]
  specialties: ["General practice", "Dermatology", "Paediatrics"]
  systems: ["Skin", "Urinary system"]
  stages: ["Follow-up"]
  patients: ["Children", "Adults"]
  boxes:
    n0: ["za-phc-2026/impetigo-renal-warning-1"]
    n1: ["za-phc-2026/impetigo-renal-warning-2"]
    n2: ["za-phc-2026/impetigo-renal-warning-3"]
    n3: ["za-phc-2026/impetigo-renal-warning-4"]
    n4: ["za-phc-2026/impetigo-renal-warning-5"]
    n5: ["za-phc-2026/impetigo-renal-warning-6"]
columns:
  - kind: text
    id: tx
    title: Diagram
    items:
      - { id: body, body: true, title: "Follow-up of impetigo and renal warning signs" }
  - { kind: evidence, id: ev, title: Recommendations }
links: []
---

```mermaid
flowchart TD
    n0["Review impetigo treatment,<br/>hygiene and the extent of<br/>infection"]
    n1{"Have sores been present for<br/>more than one week?"}
    n2["Check urine for blood"]
    n3{"Clinical features of<br/>glomerulonephritis or blood on<br/>urine strips for longer than<br/>five to seven days?"}
    n4["Refer for assessment"]
    n5["Review response. Refer if there<br/>is no improvement after the<br/>second antibiotic course"]
    n0 --> n1
    n1 -->|"Yes"| n2
    n1 -->|"No"| n3
    n2 --> n3
    n3 -->|"Yes"| n4
    n3 -->|"No"| n5
```

Independent, free, non-profit adaptation of the [South African National Department of Health primary healthcare guidance](https://www.health.gov.za/wp-content/uploads/2026/12/Primary-Healthcare-Standard-Treatment-Guidelines-and-Essential-Medicines-List-2025-2029-Review-Cycle-Updated-21-December-2026.pdf). Selected clinical decisions from the 2026 update. Follow local protocols and referral arrangements.
