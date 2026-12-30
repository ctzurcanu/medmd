---
title: "Confirming suspected CADASIL"
license: cc-by-4.0
diagram:
  summary: "Distinguish imaging clues from genetic confirmation of hereditary cerebral small vessel disease."
  topic: Brain and nerves
  status: draft
  drafted: 2026-12-30
  conditions: [{"name": "CADASIL"}]
  specialties: ["Neurology", "Medical genetics"]
  systems: ["Nervous system"]
  stages: ["Diagnosis"]
  patients: ["Adults"]
  boxes:
    n0: ["cadasil-eu-2026/cadasil-diagnostic-confirmation-1"]
    n1: ["cadasil-eu-2026/cadasil-diagnostic-confirmation-2"]
    n2: ["cadasil-eu-2026/cadasil-diagnostic-confirmation-3"]
    n3: ["cadasil-eu-2026/cadasil-diagnostic-confirmation-4"]
    n4: ["cadasil-eu-2026/cadasil-diagnostic-confirmation-5"]
    n5: ["cadasil-eu-2026/cadasil-diagnostic-confirmation-6"]
columns:
  - kind: text
    id: tx
    title: Diagram
    items:
      - { id: body, body: true, title: "Confirming suspected CADASIL" }
  - { kind: evidence, id: ev, title: Recommendations }
links: []
---

```mermaid
flowchart TD
    n0["Consider CADASIL with extensive<br/>white matter changes on MRI, a<br/>suggestive history or a<br/>characteristic presentation"]
    n1["Arrange multidisciplinary<br/>assessment and review the<br/>pedigree and MRI pattern"]
    n2["Test NOTCH3 with coverage of<br/>all exons encoding the 34<br/>EGF-like repeat domains"]
    n3{"Pathogenic variant identified?"}
    n4["Discuss the confirmed diagnosis<br/>and follow-up in a specialist<br/>centre"]
    n5["For uncertain variants consider<br/>supportive skin biopsy<br/>findings. For atypical<br/>presentations or negative<br/>targeted testing consider exome<br/>analysis"]
    n0 --> n1
    n1 --> n2
    n2 --> n3
    n3 -->|"Yes"| n4
    n3 -->|"No"| n5
```

Independent adaptation of selected text from [Rifino et al. (2026)](https://doi.org/10.1016/j.cccb.2026.100571) under [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/). Decisions are condensed and reworded for this diagram.
