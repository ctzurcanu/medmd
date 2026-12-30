---
title: "When cellulitis requires urgent referral"
license: za-ndoh
diagram:
  summary: "Recognise systemic illness, high-risk sites and possible bone involvement in primary care."
  topic: Skin and allergy
  status: draft
  drafted: 2026-12-30
  conditions: [{"name": "Cellulitis"}]
  specialties: ["General practice", "Infectious diseases", "Dermatology"]
  systems: ["Skin"]
  stages: ["Treatment"]
  patients: ["Children", "Adults"]
  boxes:
    n0: ["za-phc-2026/cellulitis-referral-triage-1"]
    n1: ["za-phc-2026/cellulitis-referral-triage-2"]
    n2: ["za-phc-2026/cellulitis-referral-triage-3"]
    n3: ["za-phc-2026/cellulitis-referral-triage-4"]
    n4: ["za-phc-2026/cellulitis-referral-triage-5"]
    n5: ["za-phc-2026/cellulitis-referral-triage-6"]
columns:
  - kind: text
    id: tx
    title: Diagram
    items:
      - { id: body, body: true, title: "When cellulitis requires urgent referral" }
  - { kind: evidence, id: ev, title: Recommendations }
links: []
---

```mermaid
flowchart TD
    n0{"Cellulitis with systemic<br/>illness, extensive spread,<br/>haemorrhagic blisters, tissue<br/>gas or gangrene?"}
    n1["Refer urgently for hospital<br/>assessment"]
    n2{"Hand, face or scalp<br/>involvement, poorly controlled<br/>diabetes or recurrent<br/>cellulitis with underlying<br/>disease?"}
    n3{"Child with marked pain,<br/>swelling or loss of function?"}
    n4["Refer urgently to exclude<br/>osteomyelitis"]
    n5["Treat under the local protocol,<br/>elevate the affected limb and<br/>refer for inadequate response.<br/>Escalate new danger signs<br/>immediately"]
    n0 -->|"Yes"| n1
    n0 -->|"No"| n2
    n2 -->|"Yes"| n1
    n2 -->|"No"| n3
    n3 -->|"Yes"| n4
    n3 -->|"No"| n5
```

Independent, free, non-profit adaptation of the [South African National Department of Health primary healthcare guidance](https://www.health.gov.za/wp-content/uploads/2026/12/Primary-Healthcare-Standard-Treatment-Guidelines-and-Essential-Medicines-List-2025-2029-Review-Cycle-Updated-21-December-2026.pdf). Selected clinical decisions from the 2026 update. Follow local protocols and referral arrangements.
