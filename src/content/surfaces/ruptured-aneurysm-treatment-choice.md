---
title: "Coiling or clipping after aneurysmal subarachnoid haemorrhage"
license: cc-by-nc-4.0
diagram:
  summary: "Distinguish the evidence for conventional coiling from decisions requiring individual specialist judgement."
  topic: Brain and nerves
  status: draft
  drafted: 2026-12-30
  conditions: [{"name": "Aneurysmal subarachnoid haemorrhage"}]
  specialties: ["Neurosurgery", "Neurology", "Radiology"]
  systems: ["Nervous system"]
  stages: ["Treatment"]
  patients: ["Adults"]
  boxes:
    n0: ["europe-asah-2026/ruptured-aneurysm-treatment-choice-1"]
    n1: ["europe-asah-2026/ruptured-aneurysm-treatment-choice-2"]
    n2: ["europe-asah-2026/ruptured-aneurysm-treatment-choice-3"]
    n3: ["europe-asah-2026/ruptured-aneurysm-treatment-choice-4"]
    n4: ["europe-asah-2026/ruptured-aneurysm-treatment-choice-5"]
columns:
  - kind: text
    id: tx
    title: Diagram
    items:
      - { id: body, body: true, title: "Coiling or clipping after aneurysmal subarachnoid haemorrhage" }
  - { kind: evidence, id: ev, title: Recommendations }
links: []
---

```mermaid
flowchart TD
    n0["Ruptured intracranial aneurysm.<br/>Arrange urgent specialist<br/>neurocritical and aneurysm care"]
    n1["The panel suggests securing the<br/>aneurysm within 24 hours of<br/>onset when the appropriate<br/>expert team is available"]
    n2{"Good clinical condition and<br/>equally suitable for<br/>conventional coiling and<br/>surgical clipping?"}
    n3["Prefer conventional coiling<br/>over clipping"]
    n4["Individualise treatment with<br/>the multidisciplinary team. The<br/>preference for standard coils<br/>does not establish superiority<br/>of other devices"]
    n0 --> n1
    n1 --> n2
    n2 -->|"Yes"| n3
    n2 -->|"No"| n4
```

Independent adaptation of selected text from [Vergouwen et al. (2026)](https://doi.org/10.1093/esj/aakag043) under [CC BY-NC 4.0](https://creativecommons.org/licenses/by-nc/4.0/). Decisions are condensed and reworded for this diagram.
