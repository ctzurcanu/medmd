---
title: "Pressure control around trabeculectomy"
license: cc-by-nc-sa-4.0
diagram:
  summary: "Review medication needs after surgery using both pressure and disease progression."
  topic: Eyes, ears, nose and teeth
  status: draft
  drafted: 2026-12-30
  conditions: [{"name": "Primary open-angle glaucoma"}]
  specialties: ["Ophthalmology"]
  systems: ["Sense organs"]
  stages: ["Treatment", "Follow-up"]
  patients: ["Adults"]
  boxes:
    n0: ["ietsi-2184/glaucoma-trabeculectomy-review-1"]
    n1: ["ietsi-2184/glaucoma-trabeculectomy-review-2"]
    n2: ["ietsi-2184/glaucoma-trabeculectomy-review-3"]
    n3: ["ietsi-2184/glaucoma-trabeculectomy-review-4"]
    n4: ["ietsi-2184/glaucoma-trabeculectomy-review-5"]
    n5: ["ietsi-2184/glaucoma-trabeculectomy-review-6"]
columns:
  - kind: text
    id: tx
    title: Diagram
    items:
      - { id: body, body: true, title: "Pressure control around trabeculectomy" }
  - { kind: evidence, id: ev, title: Recommendations }
links: []
---

```mermaid
flowchart TD
    n0["Trabeculectomy planned for<br/>open-angle glaucoma"]
    n1["Maintain prescribed<br/>pressure-lowering treatment<br/>until the day of surgery under<br/>ophthalmic supervision"]
    n2["Reassess pressure, fields,<br/>optic disc and structural<br/>findings after surgery"]
    n3{"Pressure above target or<br/>evidence of progressive damage?"}
    n4["Review adjunctive<br/>pressure-lowering medication<br/>with the surgeon"]
    n5["Continue ophthalmic monitoring"]
    n0 --> n1
    n1 --> n2
    n2 --> n3
    n3 -->|"Yes"| n4
    n3 -->|"No"| n5
```

Adapted from [EsSalud, IETSI, Peru (2021)](https://repositorio.essalud.gob.pe/handle/20.500.12959/2184) under [CC BY-NC-SA 4.0](https://creativecommons.org/licenses/by-nc-sa/4.0/). MedMD selected, translated and redrew these decisions. This draft reflects the cited Peruvian edition.
