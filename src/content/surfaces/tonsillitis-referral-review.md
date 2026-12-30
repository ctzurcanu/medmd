---
title: "Tonsillitis complications and referral for recurrent episodes"
license: za-ndoh
diagram:
  summary: "Identify complications separately from elective tonsillectomy assessment in South African primary care."
  topic: Eyes, ears, nose and teeth
  status: draft
  drafted: 2026-12-30
  conditions: [{"name": "Recurrent tonsillitis"}]
  specialties: ["General practice", "Otolaryngology"]
  systems: ["Respiratory system"]
  stages: ["Diagnosis"]
  patients: ["Children", "Adults"]
  boxes:
    n0: ["za-phc-2026/tonsillitis-referral-review-1"]
    n1: ["za-phc-2026/tonsillitis-referral-review-2"]
    n2: ["za-phc-2026/tonsillitis-referral-review-3"]
    n3: ["za-phc-2026/tonsillitis-referral-review-4"]
    n4: ["za-phc-2026/tonsillitis-referral-review-5"]
    n5: ["za-phc-2026/tonsillitis-referral-review-6"]
columns:
  - kind: text
    id: tx
    title: Diagram
    items:
      - { id: body, body: true, title: "Tonsillitis complications and referral for recurrent episodes" }
  - { kind: evidence, id: ev, title: Recommendations }
links: []
---

```mermaid
flowchart TD
    n0{"Tonsillitis with trismus or<br/>signs of a deep or<br/>peritonsillar abscess?"}
    n1["Escalate promptly for<br/>specialist assessment"]
    n2{"Suspected acute rheumatic<br/>fever, glomerulonephritis or a<br/>newly recognised heart murmur?"}
    n3{"At least six documented<br/>episodes in a year?"}
    n4["Refer for consideration of<br/>tonsillectomy"]
    n5["Continue appropriate clinical<br/>care and document further<br/>episodes"]
    n0 -->|"Yes"| n1
    n0 -->|"No"| n2
    n2 -->|"Yes"| n1
    n2 -->|"No"| n3
    n3 -->|"Yes"| n4
    n3 -->|"No"| n5
```

Independent, free, non-profit adaptation of the [South African National Department of Health primary healthcare guidance](https://www.health.gov.za/wp-content/uploads/2026/12/Primary-Healthcare-Standard-Treatment-Guidelines-and-Essential-Medicines-List-2025-2029-Review-Cycle-Updated-21-December-2026.pdf). Selected clinical decisions from the 2026 update. Follow local protocols and referral arrangements.
