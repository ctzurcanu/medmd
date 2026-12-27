---
title: "Breastfeeding: counselling and support"
license: uspstf
diagram:
  summary: "When support for breastfeeding is offered."
  topic: Pregnancy and newborn
  status: draft
  drafted: 2026-12-27
  conditions: [{ name: Breast feeding }]
  specialties: [Obstetrics, Paediatrics, General practice]
  systems: [Reproductive system]
  stages: [Prevention]
  patients: [Pregnant women, Postpartum women]
  boxes:
    start: none
    when: [uspstf-breastfeeding-2025/counsel]
    preg: [uspstf-breastfeeding-2025/counsel, uspstf-breastfeeding-2025/content]
    birth: [uspstf-breastfeeding-2025/counsel, uspstf-breastfeeding-2025/content]
    who: [uspstf-breastfeeding-2025/counsel]
    give: [uspstf-breastfeeding-2025/counsel]
    refer: [uspstf-breastfeeding-2025/counsel]
columns:
  - kind: text
    id: tx
    title: Diagram
    items:
      - { id: body, body: true, title: "Breastfeeding: counselling and support" }
  - { kind: evidence, id: ev, title: Recommendations }
  - kind: anatomy
    id: an
    title: Anatomy
    model: female-ta98
    items:
      - { id: breast, label: "Breast", latin: "mamma", select: ["TA98FEMALE:A16.0.02.001"], view: front }
links:
  - { from: 'box:birth', to: breast, type: shown-on-body }
---

```mermaid
flowchart TD
  start["Pregnant or postpartum"]
  when{"Before or after birth?"}
  preg["Education and support during pregnancy"]
  birth["Education and support after birth"]
  who{"Support available in the practice?"}
  give(["Provide it"])
  refer(["Refer for it"])
  start --> when
  when -->|"before"| preg
  preg --> birth
  when -->|"after"| birth
  birth --> who
  who -->|"yes"| give
  who -->|"no"| refer
```
