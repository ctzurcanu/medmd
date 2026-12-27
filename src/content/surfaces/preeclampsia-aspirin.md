---
title: "Preeclampsia: low-dose aspirin for prevention"
license: uspstf
diagram:
  summary: "Who takes low-dose aspirin in pregnancy to prevent preeclampsia."
  topic: Pregnancy and newborn
  status: draft
  drafted: 2026-12-27
  conditions: [{ name: Pre-eclampsia }]
  specialties: [Obstetrics, General practice]
  systems: [Cardiovascular system, Reproductive system]
  stages: [Prevention]
  patients: [Pregnant women]
  boxes:
    start: none
    high: [uspstf-preeclampsia-aspirin-2021/high]
    hlist: [uspstf-preeclampsia-aspirin-2021/high]
    mod: [uspstf-preeclampsia-aspirin-2021/moderate]
    mlist: [uspstf-preeclampsia-aspirin-2021/moderate]
    none: [uspstf-preeclampsia-aspirin-2021/low]
    week: [uspstf-preeclampsia-aspirin-2021/aspirin]
    wait: [uspstf-preeclampsia-aspirin-2021/aspirin]
    give: [uspstf-preeclampsia-aspirin-2021/aspirin]
columns:
  - kind: text
    id: tx
    title: Diagram
    items:
      - { id: body, body: true, title: "Preeclampsia: low-dose aspirin for prevention" }
  - { kind: evidence, id: ev, title: Recommendations }
  - kind: anatomy
    id: an
    title: Anatomy
    model: female-ta98
    items:
      - { id: uterus, label: "Uterus", latin: "uterus", select: ["TA98FEMALE:A09.1.03.001"], view: front }
links:
  - { from: 'box:start', to: uterus, type: shown-on-body }
---

```mermaid
flowchart TD
  start["Pregnant, able to take aspirin"]
  high{"Any high-risk factor?"}
  hlist["Previous preeclampsia, multiple pregnancy, chronic hypertension, diabetes, kidney or autoimmune disease"]
  mod{"Two or more moderate factors?"}
  mlist["Such as first birth, BMI over 30, age 35 or more, family history, in vitro conception"]
  none(["Aspirin not recommended for this purpose"])
  week{"Past 12 weeks?"}
  wait["Wait until after 12 weeks"]
  give(["Aspirin 81 mg a day"])
  start --> hlist
  hlist --> high
  high -->|"yes"| week
  high -->|"no"| mlist
  mlist --> mod
  mod -->|"yes"| week
  mod -->|"no"| none
  week -->|"no"| wait
  wait --> give
  week -->|"yes"| give
```
