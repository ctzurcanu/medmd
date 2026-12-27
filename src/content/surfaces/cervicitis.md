---
title: "Cervicitis: treatment"
license: cdc-public-domain
diagram:
  summary: "First treatment, partners and tests afterwards."
  topic: Sexual health
  status: draft
  drafted: 2026-12-27
  conditions: [{ name: Uterine cervicitis }]
  specialties: [Gynaecology, General practice]
  systems: [Reproductive system]
  stages: [Treatment, Follow-up]
  patients: [Women]
  boxes:
    start: none
    doxy: [cdc-urethritis-2021/cervicitis]
    yes1: [cdc-urethritis-2021/cervicitis]
    no1: [cdc-urethritis-2021/cervicitis]
    risk: [cdc-urethritis-2021/cervicitis]
    add: [cdc-urethritis-2021/cervicitis]
    partners: [cdc-urethritis-2021/follow]
    retest: [cdc-urethritis-2021/follow]
columns:
  - kind: text
    id: tx
    title: Diagram
    items:
      - { id: body, body: true, title: "Cervicitis: treatment" }
  - { kind: evidence, id: ev, title: Recommendations }
  - kind: anatomy
    id: an
    title: Anatomy
    model: female-ta98
    items:
      - { id: cervix, label: "Cervix of the uterus", latin: "cervix uteri", select: ["TA98FEMALE:A09.1.03.010"], view: front }
links:
  - { from: 'box:start', to: cervix, type: shown-on-body }
---

```mermaid
flowchart TD
  start["Cervicitis"]
  doxy{"Doxycycline possible?"}
  yes1["Doxycycline 100 mg twice a day for 7 days"]
  no1["Azithromycin 1 g once"]
  risk{"At risk of gonorrhoea?"}
  add["Consider treating gonorrhoea too"]
  partners["Evaluate and treat partners of the past 60 days"]
  retest(["Test again after 3 months when an infection was found"])
  start --> doxy
  doxy -->|"yes"| yes1
  doxy -->|"no"| no1
  yes1 --> risk
  no1 --> risk
  risk -->|"yes"| add
  add --> partners
  risk -->|"no"| partners
  partners --> retest
```
