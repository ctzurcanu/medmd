---
title: "Urgent decompression assessment after extensive ischaemic stroke"
license: cc-by-4.0
diagram:
  summary: "Review surgical urgency, premorbid function and the special risk of posterior fossa swelling."
  topic: Brain and nerves
  status: draft
  drafted: 2026-12-30
  conditions: [{"name": "Ischaemic stroke"}]
  specialties: ["Neurology", "Neurosurgery"]
  systems: ["Nervous system"]
  stages: ["Treatment"]
  patients: ["Adults"]
  boxes:
    n0: ["ietsi-journal-869/stroke-decompression-review-1"]
    n1: ["ietsi-journal-869/stroke-decompression-review-2"]
    n2: ["ietsi-journal-869/stroke-decompression-review-3"]
    n3: ["ietsi-journal-869/stroke-decompression-review-4"]
    n4: ["ietsi-journal-869/stroke-decompression-review-5"]
    n5: ["ietsi-journal-869/stroke-decompression-review-6"]
columns:
  - kind: text
    id: tx
    title: Diagram
    items:
      - { id: body, body: true, title: "Urgent decompression assessment after extensive ischaemic stroke" }
  - { kind: evidence, id: ev, title: Recommendations }
links: []
---

```mermaid
flowchart TD
    n0["Extensive infarction or<br/>malignant swelling needs<br/>immediate neurosurgical review"]
    n1{"Does an infratentorial infarct<br/>threaten the brainstem and<br/>fourth ventricle?"}
    n2["Consider urgent posterior fossa<br/>decompression with neurosurgery"]
    n3["Assess eligibility for<br/>decompressive craniectomy<br/>without delay"]
    n4["If older than 60, explicitly<br/>review previous function and<br/>the patient’s or family’s<br/>preferences"]
    n5["For eligible patients aim for<br/>early intervention, preferably<br/>within 48 hours of stroke onset"]
    n0 --> n1
    n1 -->|"Yes"| n2
    n1 -->|"No"| n3
    n3 --> n4
    n4 --> n5
```

English adaptation of selected EsSalud recommendations in the [journal article by Sequeiros-Chirinos et al. (2020)](https://doi.org/10.35663/amp.2020.371.869), [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/). MedMD selected, translated and redrew the decisions. The licence applies to the journal version.
