---
title: "Recurrent urinary infection in children"
license: za-ndoh
diagram:
  summary: "Decide when persistent infection or an underlying abnormality needs specialist care."
  topic: Children and adolescents
  status: draft
  drafted: 2026-12-30
  conditions: [{"name": "Recurrent urinary tract infection"}]
  specialties: ["Paediatrics", "Nephrology"]
  systems: ["Urinary system"]
  stages: ["Follow-up", "Prevention"]
  patients: ["Children"]
  boxes:
    n0: ["za-paediatric-2026/child-uti-recurrence-1"]
    n1: ["za-paediatric-2026/child-uti-recurrence-2"]
    n2: ["za-paediatric-2026/child-uti-recurrence-3"]
    n3: ["za-paediatric-2026/child-uti-recurrence-4"]
    n4: ["za-paediatric-2026/child-uti-recurrence-5"]
    n5: ["za-paediatric-2026/child-uti-recurrence-6"]
    n6: ["za-paediatric-2026/child-uti-recurrence-7"]
columns:
  - kind: text
    id: tx
    title: Diagram
    items:
      - { id: body, body: true, title: "Recurrent urinary infection in children" }
  - { kind: evidence, id: ev, title: Recommendations }
links: []
---

```mermaid
flowchart TD
    n0["Assess the response to adequate<br/>therapy"]
    n1{"Persistent fever or positive<br/>culture, suspected obstruction,<br/>renal failure or recurrent<br/>infection?"}
    n2["Refer for further assessment"]
    n3["Review structural and<br/>functional urinary tract<br/>abnormalities"]
    n4{"Child younger than two with a<br/>high-risk abnormality such as<br/>grade III or greater reflux?"}
    n5["Discuss any prophylaxis with<br/>nephrology and microbiology"]
    n6["Avoid routine long-term<br/>antibiotic prophylaxis"]
    n0 --> n1
    n1 -->|"Yes"| n2
    n1 -->|"No"| n3
    n2 --> n3
    n3 --> n4
    n4 -->|"Yes"| n5
    n4 -->|"No"| n6
```

Adapted for free, non-profit use from the South African National Department of Health’s *Paediatric Hospital Level Standard Treatment Guidelines*, July 2026 update. This pathway reflects South African practice.
