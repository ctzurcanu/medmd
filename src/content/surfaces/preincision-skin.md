---
title: "Skin and hair preparation before incision"
license: cc-by-nc-sa-4.0
diagram:
  summary: "Decide when clipping is warranted and choose an appropriate skin antiseptic."
  topic: Emergencies and surgery
  status: draft
  drafted: 2026-12-30
  conditions: [{"name": "Surgical site infection"}]
  specialties: ["Surgery", "Infection control"]
  systems: ["Skin"]
  stages: ["Prevention"]
  patients: ["Adults"]
  boxes:
    n0: ["ietsi-6105/preincision-skin-1"]
    n1: ["ietsi-6105/preincision-skin-2"]
    n2: ["ietsi-6105/preincision-skin-3"]
    n3: ["ietsi-6105/preincision-skin-4"]
    n4: ["ietsi-6105/preincision-skin-5"]
    n5: ["ietsi-6105/preincision-skin-6"]
    n6: ["ietsi-6105/preincision-skin-7"]
columns:
  - kind: text
    id: tx
    title: Diagram
    items:
      - { id: body, body: true, title: "Skin and hair preparation before incision" }
  - { kind: evidence, id: ev, title: Recommendations }
links: []
---

```mermaid
flowchart TD
    n0["Advise preoperative washing<br/>with ordinary soap or the<br/>recommended chlorhexidine wash"]
    n1{"Will hair obstruct the<br/>incision, visibility,<br/>antisepsis or device adhesion?"}
    n2["Use electric clippers"]
    n3["Leave the hair in place"]
    n4{"Is chlorhexidine or alcohol<br/>contraindicated?"}
    n5["Use an appropriate approved<br/>aqueous alternative for the<br/>site"]
    n6["Use the indicated preincision<br/>preparation such as 2 percent<br/>chlorhexidine in alcohol"]
    n0 --> n1
    n1 -->|"Yes"| n2
    n1 -->|"No"| n3
    n2 --> n4
    n3 --> n4
    n4 -->|"Yes"| n5
    n4 -->|"No"| n6
```

Adapted from [EsSalud, IETSI, Peru (2026)](https://repositorio.essalud.gob.pe/handle/20.500.12959/6105) under [CC BY-NC-SA 4.0](https://creativecommons.org/licenses/by-nc-sa/4.0/). MedMD selected, translated and redrew these decisions. This draft reflects the cited Peruvian edition.
