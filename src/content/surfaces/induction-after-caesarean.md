---
title: "Induction at term after one low uterine incision"
license: cc-by-4.0
diagram:
  summary: "Plan indicated term induction for an eligible candidate choosing vaginal birth after one caesarean."
  topic: Pregnancy and newborn
  status: draft
  drafted: 2026-12-30
  conditions: [{"name": "Previous caesarean birth"}]
  specialties: ["Obstetrics"]
  systems: ["Reproductive system"]
  stages: ["Treatment"]
  patients: ["Pregnant women"]
  boxes:
    n0: ["figo-vbac-2025/induction-after-caesarean-1"]
    n1: ["figo-vbac-2025/induction-after-caesarean-2"]
    n2: ["figo-vbac-2025/induction-after-caesarean-3"]
    n3: ["figo-vbac-2025/induction-after-caesarean-4"]
    n4: ["figo-vbac-2025/induction-after-caesarean-5"]
    n5: ["figo-vbac-2025/induction-after-caesarean-6"]
    n6: ["figo-vbac-2025/induction-after-caesarean-7"]
columns:
  - kind: text
    id: tx
    title: Diagram
    items:
      - { id: body, body: true, title: "Induction at term after one low uterine incision" }
  - { kind: evidence, id: ev, title: Recommendations }
links: []
---

```mermaid
flowchart TD
    n0["Confirm access to<br/>round-the-clock emergency<br/>caesarean, blood bank and<br/>neonatal intensive care support"]
    n1["Discuss reduced likelihood of<br/>vaginal birth and increased<br/>risk of rupture with induction"]
    n2["For indicated term induction<br/>FIGO recommends 39 to 41 weeks.<br/>Use one-to-one care and<br/>continuous electronic fetal<br/>monitoring"]
    n3["Use mechanical methods such as<br/>a balloon catheter or<br/>amniotomy. Avoid misoprostol at<br/>term"]
    n4{"Oxytocin needed for induction<br/>or augmentation?"}
    n5["Counsel about increased rupture<br/>risk and use cautiously with<br/>continued monitoring"]
    n6["Continue close monitoring for<br/>fetal heart rate changes and<br/>other signs of rupture"]
    n0 --> n1
    n1 --> n2
    n2 --> n3
    n3 --> n4
    n4 -->|"Yes"| n5
    n4 -->|"No"| n6
```

Independent adaptation of selected text from [Barnea et al. (2025)](https://doi.org/10.1002/ijgo.70406) under [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/). Decisions are condensed and reworded for this diagram.
