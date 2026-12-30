---
title: "Gastric protection with oral anti-inflammatory therapy"
license: cc-by-nc-sa-4.0
diagram:
  summary: "Check ulcer history, age and interacting medicines when an oral NSAID is appropriate for osteoarthritis."
  topic: Bones, joints and pain
  status: draft
  drafted: 2026-12-30
  conditions: [{"name": "Osteoarthritis"}]
  specialties: ["Rheumatology", "General practice"]
  systems: ["Musculoskeletal system"]
  stages: ["Prevention"]
  patients: ["Adults"]
  boxes:
    n0: ["ietsi-5338/osteoarthritis-gastroprotection-1"]
    n1: ["ietsi-5338/osteoarthritis-gastroprotection-2"]
    n2: ["ietsi-5338/osteoarthritis-gastroprotection-3"]
    n3: ["ietsi-5338/osteoarthritis-gastroprotection-4"]
    n4: ["ietsi-5338/osteoarthritis-gastroprotection-5"]
columns:
  - kind: text
    id: tx
    title: Diagram
    items:
      - { id: body, body: true, title: "Gastric protection with oral anti-inflammatory therapy" }
  - { kind: evidence, id: ev, title: Recommendations }
links: []
---

```mermaid
flowchart TD
    n0["Review contraindications and<br/>select the lowest effective<br/>dose for the shortest duration"]
    n1{"Age over 65, high-dose<br/>treatment or previous<br/>uncomplicated peptic ulcer?"}
    n2{"Also taking a glucocorticoid,<br/>anticoagulant, aspirin or other<br/>antiplatelet drug?"}
    n3["Consider adding a proton pump<br/>inhibitor and review treatment<br/>risk"]
    n4["Reassess if the dose, medicines<br/>or gastrointestinal risk change"]
    n0 --> n1
    n1 -->|"Yes"| n3
    n1 -->|"No"| n2
    n2 -->|"Yes"| n3
    n2 -->|"No"| n4
```

Adapted from [EsSalud, IETSI, Peru (2025)](https://repositorio.essalud.gob.pe/handle/20.500.12959/5338) under [CC BY-NC-SA 4.0](https://creativecommons.org/licenses/by-nc-sa/4.0/). MedMD selected, translated and redrew these decisions. This draft reflects the cited Peruvian edition.
