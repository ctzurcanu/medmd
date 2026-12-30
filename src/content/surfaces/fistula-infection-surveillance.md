---
title: "Infection surveillance at a dialysis fistula or graft"
license: cc-by-4.0
diagram:
  summary: "Select skin antisepsis and recognise findings that need immediate assessment at the dialysis unit."
  topic: Kidneys and urinary tract
  status: draft
  drafted: 2026-12-30
  conditions: [{"name": "Haemodialysis access infection"}]
  specialties: ["Nephrology", "Vascular surgery"]
  systems: ["Urinary system", "Cardiovascular system"]
  stages: ["Prevention", "Diagnosis"]
  patients: ["Adults"]
  boxes:
    n0: ["ietsi-1823/fistula-infection-surveillance-1"]
    n1: ["ietsi-1823/fistula-infection-surveillance-2"]
    n2: ["ietsi-1823/fistula-infection-surveillance-3"]
    n3: ["ietsi-1823/fistula-infection-surveillance-4"]
    n4: ["ietsi-1823/fistula-infection-surveillance-5"]
    n5: ["ietsi-1823/fistula-infection-surveillance-6"]
    n6: ["ietsi-1823/fistula-infection-surveillance-7"]
columns:
  - kind: text
    id: tx
    title: Diagram
    items:
      - { id: body, body: true, title: "Infection surveillance at a dialysis fistula or graft" }
  - { kind: evidence, id: ev, title: Recommendations }
links: []
---

```mermaid
flowchart TD
    n0["Check the access at every<br/>haemodialysis session"]
    n1{"Chlorhexidine allergy?"}
    n2["Use the approved<br/>povidone-iodine alternative"]
    n3["Use chlorhexidine antisepsis"]
    n4{"New redness, pain, tenderness,<br/>fever, chills, low pressure or<br/>altered mental state?"}
    n5["Assess urgently for access<br/>infection and systemic illness"]
    n6["Continue access surveillance at<br/>each visit"]
    n0 --> n1
    n1 -->|"Yes"| n2
    n1 -->|"No"| n3
    n2 --> n4
    n3 --> n4
    n4 -->|"Yes"| n5
    n4 -->|"No"| n6
```

Adapted from [EsSalud, IETSI, Peru (2020)](https://repositorio.essalud.gob.pe/handle/20.500.12959/1823) under [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/). MedMD selected, translated and redrew these decisions. This draft reflects the cited Peruvian edition.
