---
title: "Choosing a substrate for suspected intestinal overgrowth"
license: cc-by-nc-sa-4.0
diagram:
  summary: "Account for transit and absorption when interpreting a breath test under this consensus."
  topic: Digestive system
  status: draft
  drafted: 2026-12-30
  conditions: [{"name": "Small intestinal bacterial overgrowth"}]
  specialties: ["Gastroenterology"]
  systems: ["Digestive system"]
  stages: ["Diagnosis"]
  patients: ["Adults"]
  boxes:
    n0: ["breath-testing-2026/breath-test-substrate-1"]
    n1: ["breath-testing-2026/breath-test-substrate-2"]
    n2: ["breath-testing-2026/breath-test-substrate-3"]
    n3: ["breath-testing-2026/breath-test-substrate-4"]
    n4: ["breath-testing-2026/breath-test-substrate-5"]
columns:
  - kind: text
    id: tx
    title: Diagram
    items:
      - { id: body, body: true, title: "Choosing a substrate for suspected intestinal overgrowth" }
  - { kind: evidence, id: ev, title: Recommendations }
links: []
---

```mermaid
flowchart TD
    n0["Suspected small intestinal<br/>bacterial or intestinal<br/>methanogen overgrowth"]
    n1{"Which substrate is being used?"}
    n2["The panel prefers lactulose.<br/>Rapid transit can cause early<br/>colonic fermentation and a<br/>false positive"]
    n3["Glucose is an alternative.<br/>Proximal absorption can obscure<br/>distal overgrowth"]
    n4["Document the substrate and<br/>interpret results alongside<br/>symptoms, transit and pretest<br/>probability"]
    n0 --> n1
    n1 -->|"Lactulose"| n2
    n1 -->|"Glucose"| n3
    n2 --> n4
    n3 --> n4
```

Independent adaptation of selected text from [Perets et al. (2026)](https://doi.org/10.20524/aog.2026.1082) under [CC BY-NC-SA 4.0](https://creativecommons.org/licenses/by-nc-sa/4.0/). Decisions are condensed and reworded for this diagram.
