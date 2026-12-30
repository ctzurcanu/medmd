---
title: "When suspected osteoarthritis needs imaging review"
license: cc-by-nc-sa-4.0
diagram:
  summary: "Separate a typical clinical presentation from symptoms that warrant investigation for another cause."
  topic: Bones, joints and pain
  status: draft
  drafted: 2026-12-30
  conditions: [{"name": "Osteoarthritis"}]
  specialties: ["Rheumatology", "General practice"]
  systems: ["Musculoskeletal system"]
  stages: ["Diagnosis"]
  patients: ["Adults"]
  boxes:
    n0: ["ietsi-5338/osteoarthritis-imaging-1"]
    n1: ["ietsi-5338/osteoarthritis-imaging-2"]
    n2: ["ietsi-5338/osteoarthritis-imaging-3"]
    n3: ["ietsi-5338/osteoarthritis-imaging-4"]
    n4: ["ietsi-5338/osteoarthritis-imaging-5"]
columns:
  - kind: text
    id: tx
    title: Diagram
    items:
      - { id: body, body: true, title: "When suspected osteoarthritis needs imaging review" }
  - { kind: evidence, id: ev, title: Recommendations }
links: []
---

```mermaid
flowchart TD
    n0["Persistent joint pain related<br/>to use"]
    n1{"Age at least 45 years and<br/>morning stiffness absent or<br/>shorter than 30 minutes?"}
    n2{"Rapid progression, marked rest<br/>or night pain, inflammation,<br/>previous fracture,<br/>malalignment, weight loss or<br/>systemic symptoms?"}
    n3["Make a clinical diagnosis<br/>without routine radiographs"]
    n4["Reassess the diagnosis and<br/>consider targeted imaging for<br/>atypical features"]
    n0 --> n1
    n1 -->|"Yes"| n2
    n1 -->|"No"| n4
    n2 -->|"Yes"| n4
    n2 -->|"No"| n3
```

Adapted from [EsSalud, IETSI, Peru (2025)](https://repositorio.essalud.gob.pe/handle/20.500.12959/5338) under [CC BY-NC-SA 4.0](https://creativecommons.org/licenses/by-nc-sa/4.0/). MedMD selected, translated and redrew these decisions. This draft reflects the cited Peruvian edition.
