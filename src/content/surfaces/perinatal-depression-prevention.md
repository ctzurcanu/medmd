---
title: "Perinatal depression: prevention"
license: uspstf
diagram:
  summary: "Who is offered counselling before depression starts."
  topic: Mental health and substance use
  status: draft
  drafted: 2026-12-27
  conditions: [{ name: "Depression, postpartum" }]
  specialties: [Obstetrics, Psychiatry, General practice]
  systems: [Nervous system, Reproductive system]
  stages: [Prevention]
  patients: [Pregnant women, Postpartum women]
  boxes:
    start: none
    risk: [uspstf-perinatal-depression-2019/risk]
    watch: [uspstf-perinatal-depression-2019/risk]
    offer: [uspstf-perinatal-depression-2019/counsel]
    kind: [uspstf-perinatal-depression-2019/kind]
columns:
  - kind: text
    id: tx
    title: Diagram
    items:
      - { id: body, body: true, title: "Perinatal depression: prevention" }
  - { kind: evidence, id: ev, title: Recommendations }
links: []
---

```mermaid
flowchart TD
  start["Pregnant or postpartum, not depressed now"]
  risk{"One risk factor or more?"}
  watch(["Ask about risk again during pregnancy and after birth"])
  offer["Provide or refer to counselling"]
  kind(["Cognitive behavioural or interpersonal therapy"])
  start --> risk
  risk -->|"no"| watch
  risk -->|"yes"| offer
  offer --> kind
```
