---
title: "Genital herpes: treatment"
license: cdc-public-domain
diagram:
  summary: "First episode, recurrences, severe illness and pregnancy."
  topic: Sexual health
  status: draft
  drafted: 2026-12-27
  conditions: [{ name: Herpes genitalis }]
  specialties: [Gynaecology, General practice, Dermatology]
  systems: [Reproductive system, Skin]
  stages: [Treatment, Follow-up]
  patients: [Adults, Pregnant women]
  boxes:
    start: none
    severe: [cdc-herpes-2021/severe]
    iv: [cdc-herpes-2021/severe]
    first: [cdc-herpes-2021/first]
    treat: [cdc-herpes-2021/first]
    preg: [cdc-herpes-2021/pregnancy]
    sup36: [cdc-herpes-2021/pregnancy]
    recur: [cdc-herpes-2021/suppress, cdc-herpes-2021/episodic]
    daily: [cdc-herpes-2021/suppress]
    onset: [cdc-herpes-2021/episodic]
columns:
  - kind: text
    id: tx
    title: Diagram
    items:
      - { id: body, body: true, title: "Genital herpes: treatment" }
  - { kind: evidence, id: ev, title: Recommendations }
links: []
---

```mermaid
flowchart TD
  start["Genital herpes"]
  severe{"Severe, or signs of the nervous system?"}
  iv(["Hospital: aciclovir 5 to 10 mg/kg IV every 8 hours"])
  first{"First episode?"}
  treat["Aciclovir, famciclovir or valaciclovir for 7 to 10 days"]
  preg{"Pregnant?"}
  sup36(["Suppression from 36 weeks; caesarean when sores at labour"])
  recur{"Which plan for recurrences?"}
  daily(["Suppressive: a tablet every day"])
  onset(["Episodic: short course within a day of the first sores"])
  start --> severe
  severe -->|"yes"| iv
  severe -->|"no"| first
  first -->|"yes"| treat
  first -->|"no"| preg
  treat --> preg
  preg -->|"yes"| sup36
  preg -->|"no"| recur
  recur -->|"every day"| daily
  recur -->|"when needed"| onset
```
