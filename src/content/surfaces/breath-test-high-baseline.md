---
title: "An elevated baseline hydrogen result before breath testing"
license: cc-by-nc-sa-4.0
diagram:
  summary: "Resolve a high baseline before interpreting a substrate response."
  topic: Digestive system
  status: draft
  drafted: 2026-12-30
  conditions: [{"name": "Intestinal malabsorption"}]
  specialties: ["Gastroenterology"]
  systems: ["Digestive system"]
  stages: ["Diagnosis"]
  patients: ["Adults"]
  boxes:
    n0: ["breath-testing-2026/breath-test-high-baseline-1"]
    n1: ["breath-testing-2026/breath-test-high-baseline-2"]
    n2: ["breath-testing-2026/breath-test-high-baseline-3"]
    n3: ["breath-testing-2026/breath-test-high-baseline-4"]
    n4: ["breath-testing-2026/breath-test-high-baseline-5"]
    n5: ["breath-testing-2026/breath-test-high-baseline-6"]
columns:
  - kind: text
    id: tx
    title: Diagram
    items:
      - { id: body, body: true, title: "An elevated baseline hydrogen result before breath testing" }
  - { kind: evidence, id: ev, title: Recommendations }
links: []
---

```mermaid
flowchart TD
    n0["Record baseline symptoms and<br/>breath hydrogen and methane<br/>before the test substrate"]
    n1{"Is baseline hydrogen elevated?"}
    n2["Review preparation and recent<br/>intake. Ask the patient to<br/>rinse the mouth and drink water"]
    n3{"Does repeat baseline sampling<br/>remain above the protocol<br/>threshold?"}
    n4["Consider cancelling and<br/>rescheduling with preparation<br/>guidance"]
    n5["Record the test substrate and<br/>track gases and symptoms at<br/>defined intervals"]
    n0 --> n1
    n1 -->|"Yes"| n2
    n1 -->|"No"| n5
    n2 --> n3
    n3 -->|"Yes"| n4
    n3 -->|"No"| n5
```

Independent adaptation of selected text from [Perets et al. (2026)](https://doi.org/10.20524/aog.2026.1082) under [CC BY-NC-SA 4.0](https://creativecommons.org/licenses/by-nc-sa/4.0/). Decisions are condensed and reworded for this diagram.
