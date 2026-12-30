---
title: "MRSA screening before selected operations"
license: cc-by-nc-sa-4.0
diagram:
  summary: "Connect a documented colonisation result with perioperative prophylaxis planning."
  topic: Emergencies and surgery
  status: draft
  drafted: 2026-12-30
  conditions: [{"name": "Surgical site infection"}]
  specialties: ["Surgery", "Infection control"]
  systems: ["Skin"]
  stages: ["Prevention"]
  patients: ["Adults"]
  boxes:
    n0: ["ietsi-6105/surgery-mrsa-prophylaxis-1"]
    n1: ["ietsi-6105/surgery-mrsa-prophylaxis-2"]
    n2: ["ietsi-6105/surgery-mrsa-prophylaxis-3"]
    n3: ["ietsi-6105/surgery-mrsa-prophylaxis-4"]
    n4: ["ietsi-6105/surgery-mrsa-prophylaxis-5"]
    n5: ["ietsi-6105/surgery-mrsa-prophylaxis-6"]
    n6: ["ietsi-6105/surgery-mrsa-prophylaxis-7"]
columns:
  - kind: text
    id: tx
    title: Diagram
    items:
      - { id: body, body: true, title: "MRSA screening before selected operations" }
  - { kind: evidence, id: ev, title: Recommendations }
links: []
---

```mermaid
flowchart TD
    n0["Elective cardiac surgery,<br/>neurosurgery or orthopaedic<br/>implantation"]
    n1{"Would the result change<br/>antibiotic prophylaxis?"}
    n2["Consider preoperative MRSA<br/>screening"]
    n3["Review any existing<br/>colonisation results"]
    n4{"Documented MRSA colonisation?"}
    n5["Add vancomycin to standard<br/>prophylaxis for the indicated<br/>procedures under the surgical<br/>protocol"]
    n6["Use procedure-specific<br/>prophylaxis and individualise<br/>coverage for known resistant<br/>Gram-negative colonisation with<br/>stewardship advice"]
    n0 --> n1
    n1 -->|"Yes"| n2
    n1 -->|"No"| n3
    n2 --> n4
    n3 --> n4
    n4 -->|"Yes"| n5
    n4 -->|"No"| n6
```

Adapted from [EsSalud, IETSI, Peru (2026)](https://repositorio.essalud.gob.pe/handle/20.500.12959/6105) under [CC BY-NC-SA 4.0](https://creativecommons.org/licenses/by-nc-sa/4.0/). MedMD selected, translated and redrew these decisions. This draft reflects the cited Peruvian edition.
