---
title: "Reviewing psychotherapy for mild depression"
license: cc-by-4.0
diagram:
  summary: "Use symptom change during a course of psychotherapy to decide when to revise the plan."
  topic: Mental health and substance use
  status: draft
  drafted: 2026-12-30
  conditions: [{"name": "Mild depression"}]
  specialties: ["Psychiatry", "General practice"]
  systems: ["Mental health"]
  stages: ["Follow-up"]
  patients: ["Adults"]
  boxes:
    n0: ["ietsi-1818/mild-depression-psychotherapy-1"]
    n1: ["ietsi-1818/mild-depression-psychotherapy-2"]
    n2: ["ietsi-1818/mild-depression-psychotherapy-3"]
    n3: ["ietsi-1818/mild-depression-psychotherapy-4"]
    n4: ["ietsi-1818/mild-depression-psychotherapy-5"]
    n5: ["ietsi-1818/mild-depression-psychotherapy-6"]
    n6: ["ietsi-1818/mild-depression-psychotherapy-7"]
    n7: ["ietsi-1818/mild-depression-psychotherapy-8"]
    n8: ["ietsi-1818/mild-depression-psychotherapy-9"]
columns:
  - kind: text
    id: tx
    title: Diagram
    items:
      - { id: body, body: true, title: "Reviewing psychotherapy for mild depression" }
  - { kind: evidence, id: ev, title: Recommendations }
links: []
---

```mermaid
flowchart TD
    n0["Record baseline PHQ-9 and<br/>monitor safety throughout care"]
    n1["Reassess by the sixth session<br/>with the PHQ-9"]
    n2{"Clear response?"}
    n3["Continue psychotherapy"]
    n4["Reformulate the therapy plan<br/>with the patient"]
    n5["Reassess during sessions 8 to<br/>20 or earlier if worsening"]
    n6{"Has the patient responded?"}
    n7["Assess whether remission<br/>persists for 3 weeks"]
    n8["Reconsider underlying illness<br/>and progression to moderate or<br/>severe depression"]
    n0 --> n1
    n1 --> n2
    n2 -->|"Yes"| n3
    n2 -->|"Partial or none"| n4
    n3 --> n5
    n4 --> n5
    n5 --> n6
    n6 -->|"Yes"| n7
    n6 -->|"No"| n8
```

Adapted from [EsSalud, IETSI, Peru (2019)](https://repositorio.essalud.gob.pe/handle/20.500.12959/1818) under [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/). MedMD selected, translated and redrew these decisions. This draft reflects the cited Peruvian edition.
