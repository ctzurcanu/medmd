---
title: "Lost or vomited opioid treatment doses"
license: cc-by-4.0
diagram:
  summary: "Check verification, the route of administration and the need for a prescriber review."
  topic: Mental health and substance use
  status: draft
  drafted: 2026-12-30
  conditions: [{"name": "Opioid use disorder"}]
  specialties: ["Addiction medicine"]
  systems: ["Mental health"]
  stages: ["Treatment", "Follow-up"]
  patients: ["Adults"]
  boxes:
    n0: ["nz-ost-2025/lost", "nz-ost-2025/vomit"]
    n1: ["nz-ost-2025/lost"]
    n2: ["nz-ost-2025/vomit"]
    n3: ["nz-ost-2025/vomit", "nz-ost-2025/lost"]
    n4: ["nz-ost-2025/lost"]
    n5: ["nz-ost-2025/vomit"]
    n6: ["nz-ost-2025/repeated"]
columns:
  - kind: text
    id: tx
    title: Diagram
    items:
      - { id: body, body: true, title: "Lost or vomited opioid treatment doses" }
  - { kind: evidence, id: ev, title: Recommendations }
links: []
---

```mermaid
flowchart TD
    n0{"Reason for replacement request?"}
    n1{"Can the circumstances be<br/>verified?"}
    n2{"Oral methadone vomited within<br/>30 minutes?"}
    n3["Prescriber assesses need and<br/>safety. Check whether vomiting<br/>was observed"]
    n4["Do not authorise replacement"]
    n5["Avoid automatic replacement.<br/>Sublingual buprenorphine uptake<br/>is usually unaffected"]
    n6["Review repeated requests and<br/>involve maternity care in<br/>pregnancy"]
    n0 -->|"Lost or stolen"| n1
    n0 -->|"Vomiting"| n2
    n1 -->|"Yes"| n3
    n1 -->|"No"| n4
    n2 -->|"Yes"| n3
    n2 -->|"No"| n5
    n3 --> n6
    n5 --> n6
```

Applies to oral methadone and sublingual buprenorphine. A replacement requires prescriber approval.

Adapted from Te Pou (2025), [New Zealand Practice Guidelines for Opioid Substitution Treatment](https://www.health.govt.nz/publications/new-zealand-practice-guidelines-for-opioid-substitution-treatment-2025), Wellington, Ministry of Health. These decisions apply to New Zealand services.
