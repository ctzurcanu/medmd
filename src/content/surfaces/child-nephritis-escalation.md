---
title: "When to refer a child with post-streptococcal nephritis"
license: za-ndoh
diagram:
  summary: "Separate urgent deterioration from abnormal findings that persist during recovery."
  topic: Children and adolescents
  status: draft
  drafted: 2026-12-30
  conditions: [{"name": "Post-streptococcal glomerulonephritis"}]
  specialties: ["Paediatrics", "Nephrology"]
  systems: ["Urinary system"]
  stages: ["Follow-up"]
  patients: ["Children"]
  boxes:
    n0: ["za-paediatric-2026/child-nephritis-escalation-1"]
    n1: ["za-paediatric-2026/child-nephritis-escalation-2"]
    n2: ["za-paediatric-2026/child-nephritis-escalation-3"]
    n3: ["za-paediatric-2026/child-nephritis-escalation-4"]
    n4: ["za-paediatric-2026/child-nephritis-escalation-5"]
    n5: ["za-paediatric-2026/child-nephritis-escalation-6"]
    n6: ["za-paediatric-2026/child-nephritis-escalation-7"]
    n7: ["za-paediatric-2026/child-nephritis-escalation-8"]
columns:
  - kind: text
    id: tx
    title: Diagram
    items:
      - { id: body, body: true, title: "When to refer a child with post-streptococcal nephritis" }
  - { kind: evidence, id: ev, title: Recommendations }
links: []
---

```mermaid
flowchart TD
    n0["Check urine output, renal<br/>function, blood pressure,<br/>breathing and circulation"]
    n1{"Uncontrolled hypertension,<br/>progressive kidney failure with<br/>low output or refractory heart<br/>failure or lung oedema?"}
    n2["Arrange urgent referral"]
    n3{"Anuria with acute fluid<br/>overload unresponsive to<br/>furosemide?"}
    n4{"Persistent proteinuria,<br/>hypertension or renal<br/>impairment, uncertain cause or<br/>family history of kidney<br/>disease?"}
    n5["Seek specialist advice"]
    n6{"Visible blood in urine beyond<br/>four weeks or low complement<br/>beyond six weeks?"}
    n7["Continue follow-up for<br/>resolution"]
    n0 --> n1
    n1 -->|"Yes"| n2
    n1 -->|"No"| n3
    n3 -->|"Yes"| n2
    n3 -->|"No"| n4
    n4 -->|"Yes"| n5
    n4 -->|"No"| n6
    n6 -->|"Yes"| n5
    n6 -->|"No"| n7
```

Adapted for free, non-profit use from the South African National Department of Health’s *Paediatric Hospital Level Standard Treatment Guidelines*, July 2026 update. This pathway reflects South African practice.
