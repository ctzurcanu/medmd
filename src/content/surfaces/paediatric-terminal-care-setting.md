---
title: "Planning the place of care for a dying child"
license: za-ndoh
diagram:
  summary: "Assess whether symptom control and family support can be provided at home."
  topic: Children and adolescents
  status: draft
  drafted: 2026-12-30
  conditions: [{"name": "Paediatric palliative care"}]
  specialties: ["Paediatrics", "Palliative care"]
  systems: ["Whole body"]
  stages: ["Treatment"]
  patients: ["Children", "Adolescents"]
  boxes:
    n0: ["za-paediatric-2026/paediatric-terminal-care-setting-1"]
    n1: ["za-paediatric-2026/paediatric-terminal-care-setting-2"]
    n2: ["za-paediatric-2026/paediatric-terminal-care-setting-3"]
    n3: ["za-paediatric-2026/paediatric-terminal-care-setting-4"]
    n4: ["za-paediatric-2026/paediatric-terminal-care-setting-5"]
columns:
  - kind: text
    id: tx
    title: Diagram
    items:
      - { id: body, body: true, title: "Planning the place of care for a dying child" }
  - { kind: evidence, id: ev, title: Recommendations }
links: []
---

```mermaid
flowchart TD
    n0["Discuss the child’s needs with<br/>caregivers and prepare the<br/>family for changes at the end<br/>of life"]
    n1{"Is oxygen needed for relief but<br/>unavailable at home, or are IV<br/>or tube treatments needed for<br/>comfort?"}
    n2["Consider inpatient hospital or<br/>hospice care to relieve<br/>suffering"]
    n3{"Are symptoms escalating or are<br/>carers unable to cope at home?"}
    n4["Support home care where<br/>feasible and review the plan as<br/>comfort needs change"]
    n0 --> n1
    n1 -->|"Yes"| n2
    n1 -->|"No"| n3
    n3 -->|"Yes"| n2
    n3 -->|"No"| n4
```

Independent, free, non-profit adaptation of the [South African National Department of Health paediatric hospital guidance](https://www.health.gov.za/wp-content/uploads/2026/08/Paediatric-STGs-and-EML-2025-2029-Cycle-Updated-July-2026.pdf). Selected clinical decisions from the 2026 update. Follow local protocols and referral arrangements.
