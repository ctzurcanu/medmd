---
title: "When to reassess nerve function in leprosy"
license: cc-by-nc-sa-4.0
diagram:
  summary: "Plan scheduled and additional neurological assessments during treatment and after it ends."
  topic: Infections
  status: draft
  drafted: 2026-12-30
  conditions: [{"name": "Leprosy"}]
  specialties: ["Infectious diseases", "Dermatology"]
  systems: ["Skin", "Nervous system"]
  stages: ["Follow-up"]
  patients: ["Adults", "Children"]
  boxes:
    n0: ["br-leprosy-2022/routine", "br-leprosy-2022/symptoms", "br-leprosy-2022/monthly"]
    n1: ["br-leprosy-2022/monthly"]
    n2: ["br-leprosy-2022/symptoms"]
    n3: ["br-leprosy-2022/symptoms"]
    n4: ["br-leprosy-2022/routine"]
columns:
  - kind: text
    id: tx
    title: Diagram
    items:
      - { id: body, body: true, title: "When to reassess nerve function in leprosy" }
  - { kind: evidence, id: ev, title: Recommendations }
links: []
---

```mermaid
flowchart TD
    n0{"Why is the patient being seen?"}
    n1["At monthly visits review<br/>adherence, reactions, adverse<br/>effects and nerve symptoms"]
    n2["Reassess now, including after<br/>treatment has ended"]
    n3["Repeat before and after nerve<br/>decompression or rehabilitation<br/>surgery"]
    n4["At diagnosis, every three<br/>months and at the last<br/>supervised dose, assess nerve<br/>function"]
    n0 -->|"Scheduled"| n1
    n0 -->|"New nerve symptoms"| n2
    n0 -->|"Surgery"| n3
    n1 --> n4
```

See [warning signs of a reaction](../leprosy-treatment-warning-signs/).

Adapted in English from the Brazilian Ministry of Health’s 2022 leprosy protocol for care in Brazil.
