---
title: "Discussing brain imaging in hereditary haemorrhagic telangiectasia"
license: cc-by-4.0
diagram:
  summary: "Separate symptoms and incidental findings from a discussion of screening under the European position statement."
  topic: Heart and circulation
  status: draft
  drafted: 2026-12-30
  conditions: [{"name": "Hereditary haemorrhagic telangiectasia"}]
  specialties: ["Neurology", "Medical genetics"]
  systems: ["Nervous system", "Cardiovascular system"]
  stages: ["Screening"]
  patients: ["Adults"]
  boxes:
    n0: ["hht-brain-screening/hht-brain-screening-1"]
    n1: ["hht-brain-screening/hht-brain-screening-2"]
    n2: ["hht-brain-screening/hht-brain-screening-3"]
    n3: ["hht-brain-screening/hht-brain-screening-4"]
    n4: ["hht-brain-screening/hht-brain-screening-5"]
    n5: ["hht-brain-screening/hht-brain-screening-6"]
columns:
  - kind: text
    id: tx
    title: Diagram
    items:
      - { id: body, body: true, title: "Discussing brain imaging in hereditary haemorrhagic telangiectasia" }
  - { kind: evidence, id: ev, title: Recommendations }
links: []
---

```mermaid
flowchart TD
    n0["Hereditary haemorrhagic<br/>telangiectasia with a question<br/>about cerebral arteriovenous<br/>malformations"]
    n1{"Neurological symptoms<br/>suggesting a vascular lesion?"}
    n2["Use appropriate emergency or<br/>neurological evaluation without<br/>waiting for screening"]
    n3{"Was a cerebral malformation<br/>discovered incidentally?"}
    n4["Arrange expert review of<br/>lesion-specific treatment<br/>benefits and risks"]
    n5["Offer an informed discussion of<br/>possible harms and uncertain<br/>preventive benefit. This panel<br/>does not support blanket<br/>asymptomatic screening"]
    n0 --> n1
    n1 -->|"Yes"| n2
    n1 -->|"No"| n3
    n3 -->|"Yes"| n4
    n3 -->|"No"| n5
```

Independent adaptation of selected text from [Eker et al. (2020)](https://doi.org/10.1186/s13023-020-01386-9) under [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/). Decisions are condensed and reworded for this diagram.
