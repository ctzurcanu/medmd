---
title: "Vaginal candidiasis: treatment"
license: cdc-public-domain
diagram:
  summary: "Uncomplicated, severe, recurrent and other kinds, and pregnancy."
  topic: Sexual health
  status: draft
  drafted: 2026-12-27
  conditions: [{ name: "Candidiasis, vulvovaginal" }]
  specialties: [Gynaecology, General practice]
  systems: [Reproductive system]
  stages: [Treatment]
  patients: [Women, Pregnant women]
  boxes:
    start: none
    preg: [cdc-candidiasis-2021/pregnancy]
    top: [cdc-candidiasis-2021/pregnancy]
    comp: [cdc-candidiasis-2021/kinds]
    simple: [cdc-candidiasis-2021/simple]
    which: [cdc-candidiasis-2021/kinds]
    severe: [cdc-candidiasis-2021/severe]
    recur: [cdc-candidiasis-2021/recurrent]
    weekly: [cdc-candidiasis-2021/recurrent]
    other: [cdc-candidiasis-2021/other]
columns:
  - kind: text
    id: tx
    title: Diagram
    items:
      - { id: body, body: true, title: "Vaginal candidiasis: treatment" }
  - { kind: evidence, id: ev, title: Recommendations }
  - kind: anatomy
    id: an
    title: Anatomy
    model: female-ta98
    items:
      - { id: vagina, label: "Vagina", latin: "vagina", select: ["TA98FEMALE:A09.1.04.001"], view: front }
links:
  - { from: 'box:start', to: vagina, type: shown-on-body }
---

```mermaid
flowchart TD
  start["Vaginal candidiasis confirmed"]
  preg{"Pregnant?"}
  top(["Vaginal azole for 7 days, no fluconazole"])
  comp{"Severe, recurrent, other species, diabetes or weak immunity?"}
  simple(["Vaginal azole, or fluconazole 150 mg once"])
  which{"Which?"}
  severe(["Severe: vaginal azole for 7 to 14 days, or fluconazole twice, 72 hours apart"])
  recur["Recurrent: 7 to 14 days, or fluconazole every third day 3 times"]
  weekly(["Then fluconazole weekly for 6 months"])
  other(["Other species: azole other than fluconazole for 7 to 14 days"])
  start --> preg
  preg -->|"yes"| top
  preg -->|"no"| comp
  comp -->|"no"| simple
  comp -->|"yes"| which
  which --> severe
  which --> recur
  which --> other
  recur --> weekly
```
