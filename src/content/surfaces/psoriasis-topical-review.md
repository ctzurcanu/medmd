---
title: "Reviewing topical treatment for mild plaque psoriasis"
license: cc-by-nc-sa-4.0
diagram:
  summary: "Select a preparation for the affected site and review the response after four weeks."
  topic: Skin and allergy
  status: draft
  drafted: 2026-12-30
  conditions: [{"name": "Plaque psoriasis"}]
  specialties: ["Dermatology"]
  systems: ["Skin"]
  stages: ["Treatment"]
  patients: ["Adults"]
  boxes:
    n0: ["ietsi-6110/psoriasis-topical-review-1"]
    n1: ["ietsi-6110/psoriasis-topical-review-2"]
    n2: ["ietsi-6110/psoriasis-topical-review-3"]
    n3: ["ietsi-6110/psoriasis-topical-review-4"]
    n4: ["ietsi-6110/psoriasis-topical-review-5"]
    n5: ["ietsi-6110/psoriasis-topical-review-6"]
    n6: ["ietsi-6110/psoriasis-topical-review-7"]
    n7: ["ietsi-6110/psoriasis-topical-review-8"]
    n8: ["ietsi-6110/psoriasis-topical-review-9"]
    n9: ["ietsi-6110/psoriasis-topical-review-10"]
columns:
  - kind: text
    id: tx
    title: Diagram
    items:
      - { id: body, body: true, title: "Reviewing topical treatment for mild plaque psoriasis" }
  - { kind: evidence, id: ev, title: Recommendations }
links: []
---

```mermaid
flowchart TD
    n0["Mild plaque psoriasis suitable<br/>for topical therapy"]
    n1{"Which area is involved?"}
    n2["Use a low-potency preparation<br/>suitable for sensitive skin"]
    n3["Choose an appropriate scalp<br/>lotion"]
    n4["Use a suitable potent topical<br/>corticosteroid under clinical<br/>supervision"]
    n5["Review at 4 weeks for treatment<br/>response"]
    n6{"Adequate response?"}
    n7["Plan gradual reduction and<br/>maintenance"]
    n8["Check adherence and consider<br/>changing the preparation if<br/>correctly used"]
    n9["Review again in 4 weeks and<br/>refer persistent non-response<br/>for specialist assessment"]
    n0 --> n1
    n1 -->|"Face or folds"| n2
    n1 -->|"Scalp or hairy skin"| n3
    n1 -->|"Trunk or limbs"| n4
    n2 --> n5
    n3 --> n5
    n4 --> n5
    n5 --> n6
    n6 -->|"Yes"| n7
    n6 -->|"No"| n8
    n8 --> n9
```

Adapted from [EsSalud, IETSI, Peru (2026)](https://repositorio.essalud.gob.pe/handle/20.500.12959/6110) under [CC BY-NC-SA 4.0](https://creativecommons.org/licenses/by-nc-sa/4.0/). MedMD selected, translated and redrew these decisions. This draft reflects the cited Peruvian edition.
