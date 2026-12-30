---
title: "Sepsis escalation when an ICU bed is unavailable"
license: cc-by-nc-4.0
diagram:
  summary: "Review clinical capacity while urgent sepsis care continues in a resource-limited hospital."
  topic: Emergencies and surgery
  status: draft
  drafted: 2026-12-30
  conditions: [{"name": "Sepsis"}]
  specialties: ["Intensive care", "Emergency medicine"]
  systems: ["Whole body"]
  stages: ["Treatment"]
  patients: ["Adults"]
  boxes:
    n0: ["resource-limited-sepsis/sepsis-critical-care-transfer-1"]
    n1: ["resource-limited-sepsis/sepsis-critical-care-transfer-2"]
    n2: ["resource-limited-sepsis/sepsis-critical-care-transfer-3"]
    n3: ["resource-limited-sepsis/sepsis-critical-care-transfer-4"]
    n4: ["resource-limited-sepsis/sepsis-critical-care-transfer-5"]
    n5: ["resource-limited-sepsis/sepsis-critical-care-transfer-6"]
columns:
  - kind: text
    id: tx
    title: Diagram
    items:
      - { id: body, body: true, title: "Sepsis escalation when an ICU bed is unavailable" }
  - { kind: evidence, id: ev, title: Recommendations }
links: []
---

```mermaid
flowchart TD
    n0["Adult with sepsis requiring<br/>escalation beyond the current<br/>care setting"]
    n1["Check clinical expertise,<br/>available tests, treatment<br/>options and support for safe<br/>transport"]
    n2{"Transferring to a higher level<br/>of care?"}
    n3["Assess and support airway and<br/>breathing, provide appropriate<br/>oxygen, IV access, fluids and<br/>antimicrobials before prompt<br/>transfer"]
    n4["Seek remote critical care<br/>advice if available and<br/>establish an escalation plan"]
    n5["Ensure access to basic imaging<br/>and source control with staff<br/>able to monitor breathing,<br/>neurological status,<br/>saturation, perfusion, blood<br/>pressure and glucose frequently"]
    n0 --> n1
    n1 --> n2
    n2 -->|"Yes"| n3
    n2 -->|"No"| n4
    n4 --> n5
```

Independent adaptation of selected text from [Thwaites et al. (2025)](https://doi.org/10.1007/s00134-024-07735-7) under [CC BY-NC 4.0](https://creativecommons.org/licenses/by-nc/4.0/). Decisions are condensed and reworded for this diagram.
