---
title: "BRCA-related cancer: risk assessment and testing"
license: uspstf
diagram:
  summary: "Which women are assessed for BRCA1/2 mutations, and in which order counselling and testing come."
  topic: Cancer
  anamnesis: Family history
  status: draft
  drafted: 2026-12-27
  conditions: [{ name: Breast neoplasms }, { name: Ovarian neoplasms }, { name: Hereditary breast and ovarian cancer syndrome }]
  specialties: [General practice, Oncology, Medical genetics]
  systems: [Reproductive system]
  stages: [Screening, Prevention]
  patients: [Women]
  boxes:
    start: none
    hist: [uspstf-brca-2019/assess, uspstf-brca-2019/others]
    no: [uspstf-brca-2019/others]
    tool: [uspstf-brca-2019/assess, uspstf-brca-2019/tools]
    pos: [uspstf-brca-2019/assess]
    counsel: [uspstf-brca-2019/assess]
    ind: [uspstf-brca-2019/assess]
    test: [uspstf-brca-2019/assess]
    usual: [uspstf-brca-2019/assess]
columns:
  - kind: text
    id: tx
    title: Diagram
    items:
      - { id: body, body: true, title: "BRCA-related cancer: risk assessment and testing" }
  - { kind: evidence, id: ev, title: Recommendations }
  - kind: anatomy
    id: an
    title: Anatomy
    model: female-ta98
    items:
      - { id: breast, label: "Breast", latin: "mamma", select: ["TA98FEMALE:A16.0.02.001"], view: front }
      - { id: ovaries, label: "Ovaries", latin: "ovaria", select: ["TA98FEMALE:A09.1.01.001"], view: front }
links:
  - { from: 'box:start', to: breast, type: shown-on-body }
  - { from: 'box:start', to: ovaries, type: shown-on-body }
---

```mermaid
flowchart TD
  start["Woman without a known BRCA1/2 mutation"]
  hist{"History of breast, ovarian, tubal or peritoneal cancer in herself or family, or linked ancestry?"}
  no(["No routine assessment or testing"])
  tool["Brief familial risk tool, such as Ontario or Manchester"]
  pos{"Tool positive?"}
  counsel["Genetic counselling"]
  ind{"Testing indicated after counselling?"}
  test(["Genetic testing"])
  usual(["No testing now"])
  start --> hist
  hist -->|"no"| no
  hist -->|"yes"| tool
  tool --> pos
  pos -->|"no"| usual
  pos -->|"yes"| counsel
  counsel --> ind
  ind -->|"yes"| test
  ind -->|"no"| usual
```
