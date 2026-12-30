---
title: "Assessing candidacy for bypass in moyamoya disease"
license: cc-by-nc-4.0
diagram:
  summary: "Integrate neurological history and perfusion findings before specialist surgical decisions."
  topic: Brain and nerves
  status: draft
  drafted: 2026-12-30
  conditions: [{"name": "Moyamoya disease"}]
  specialties: ["Neurology", "Neurosurgery"]
  systems: ["Nervous system", "Cardiovascular system"]
  stages: ["Treatment"]
  patients: ["Children", "Adults"]
  boxes:
    n0: ["moyamoya-china-2024/moyamoya-bypass-review-1"]
    n1: ["moyamoya-china-2024/moyamoya-bypass-review-2"]
    n2: ["moyamoya-china-2024/moyamoya-bypass-review-3"]
    n3: ["moyamoya-china-2024/moyamoya-bypass-review-4"]
    n4: ["moyamoya-china-2024/moyamoya-bypass-review-5"]
columns:
  - kind: text
    id: tx
    title: Diagram
    items:
      - { id: body, body: true, title: "Assessing candidacy for bypass in moyamoya disease" }
  - { kind: evidence, id: ev, title: Recommendations }
links: []
---

```mermaid
flowchart TD
    n0["Confirmed moyamoya disease<br/>under neurovascular review"]
    n1{"Attributable ischaemic<br/>episodes, cognitive changes or<br/>disease-related haemorrhage<br/>after exclusion of other<br/>causes?"}
    n2["Discuss revascularisation with<br/>the cerebrovascular team and<br/>evaluate perfusion and reserve"]
    n3["Check functional imaging for<br/>low flow or impaired reserve<br/>that may support a bypass<br/>indication"]
    n4["Individualise the decision and<br/>screen for surgical<br/>contraindications. Seek early<br/>assessment in affected children"]
    n0 --> n1
    n1 -->|"Yes"| n2
    n1 -->|"No"| n3
    n2 --> n4
    n3 --> n4
```

Independent adaptation of selected text from [Ni et al. (2026)](https://doi.org/10.1136/svn-2024-003925) under [CC BY-NC 4.0](https://creativecommons.org/licenses/by-nc/4.0/). Decisions are condensed and reworded for this diagram.
