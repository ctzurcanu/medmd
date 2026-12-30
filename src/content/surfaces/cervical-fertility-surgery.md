---
title: "Fertility preservation in early cervical cancer"
license: cc-by-4.0
diagram:
  summary: "Review eligibility for conservative surgery before choosing the operation."
  topic: Cancer
  status: draft
  drafted: 2026-12-30
  conditions: [{"name": "Cervical cancer"}]
  specialties: ["Oncology", "Gynaecology"]
  systems: ["Reproductive system"]
  stages: ["Treatment"]
  patients: ["Women"]
  boxes:
    n0: ["ietsi-1835/cervical-fertility-surgery-1"]
    n1: ["ietsi-1835/cervical-fertility-surgery-2"]
    n2: ["ietsi-1835/cervical-fertility-surgery-3"]
    n3: ["ietsi-1835/cervical-fertility-surgery-4"]
    n4: ["ietsi-1835/cervical-fertility-surgery-5"]
    n5: ["ietsi-1835/cervical-fertility-surgery-6"]
columns:
  - kind: text
    id: tx
    title: Diagram
    items:
      - { id: body, body: true, title: "Fertility preservation in early cervical cancer" }
  - { kind: evidence, id: ev, title: Recommendations }
links: []
---

```mermaid
flowchart TD
    n0{"Does the patient wish to<br/>preserve fertility and have a<br/>possibility of pregnancy?"}
    n1{"FIGO IA1 to IB1 and lesion<br/>under 2 cm?"}
    n2{"Pelvic MRI shows no nodal<br/>metastases?"}
    n3{"Has neuroendocrine or another<br/>rare histology been excluded?"}
    n4["Discuss fertility-sparing<br/>options and stage-specific<br/>nodal assessment with<br/>gynaecological oncology"]
    n5["Review other stage-appropriate<br/>management with the cancer team"]
    n0 -->|"Yes"| n1
    n0 -->|"No"| n5
    n1 -->|"Yes"| n2
    n1 -->|"No"| n5
    n2 -->|"Yes"| n3
    n2 -->|"No"| n5
    n3 -->|"Yes"| n4
    n3 -->|"No"| n5
```

Adapted from [EsSalud, IETSI, Peru (2020)](https://repositorio.essalud.gob.pe/handle/20.500.12959/1835) under [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/). MedMD selected, translated and redrew these decisions. This draft reflects the cited Peruvian edition.
