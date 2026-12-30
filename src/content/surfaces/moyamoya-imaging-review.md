---
title: "Imaging to distinguish moyamoya disease and syndrome"
license: cc-by-nc-4.0
diagram:
  summary: "Select confirmatory imaging and look for associated disorders before labelling moyamoya disease."
  topic: Brain and nerves
  status: draft
  drafted: 2026-12-30
  conditions: [{"name": "Moyamoya angiopathy"}]
  specialties: ["Neurology", "Radiology"]
  systems: ["Nervous system", "Cardiovascular system"]
  stages: ["Diagnosis"]
  patients: ["Children", "Adults"]
  boxes:
    n0: ["moyamoya-china-2024/moyamoya-imaging-review-1"]
    n1: ["moyamoya-china-2024/moyamoya-imaging-review-2"]
    n2: ["moyamoya-china-2024/moyamoya-imaging-review-3"]
    n3: ["moyamoya-china-2024/moyamoya-imaging-review-4"]
    n4: ["moyamoya-china-2024/moyamoya-imaging-review-5"]
    n5: ["moyamoya-china-2024/moyamoya-imaging-review-6"]
columns:
  - kind: text
    id: tx
    title: Diagram
    items:
      - { id: body, body: true, title: "Imaging to distinguish moyamoya disease and syndrome" }
  - { kind: evidence, id: ev, title: Recommendations }
links: []
---

```mermaid
flowchart TD
    n0["Suspected moyamoya angiopathy"]
    n1{"Adult suitable for catheter<br/>angiography?"}
    n2["Prefer whole-brain digital<br/>subtraction angiography for<br/>confirmation"]
    n3["In children or adults unable to<br/>undergo angiography, consider<br/>MRI with MR angiography and<br/>interpret cautiously"]
    n4["Assess associated conditions<br/>and posterior cerebral artery<br/>involvement"]
    n5["Consider moyamoya syndrome when<br/>an associated disorder explains<br/>the vascular findings"]
    n0 --> n1
    n1 -->|"Yes"| n2
    n1 -->|"No"| n3
    n2 --> n4
    n3 --> n4
    n4 --> n5
```

Independent adaptation of selected text from [Ni et al. (2026)](https://doi.org/10.1136/svn-2024-003925) under [CC BY-NC 4.0](https://creativecommons.org/licenses/by-nc/4.0/). Decisions are condensed and reworded for this diagram.
