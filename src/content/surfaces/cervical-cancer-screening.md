---
title: "Cervical cancer: screening"
license: uspstf
diagram:
  summary: "Which test is used at which age, and when screening stops."
  topic: Cancer
  status: draft
  drafted: 2026-12-27
  conditions: [{ name: Uterine cervical neoplasms }, { name: Papillomavirus infections }]
  specialties: [General practice, Gynaecology, Oncology]
  systems: [Reproductive system]
  stages: [Screening]
  patients: [Women, Older adults]
  boxes:
    start: none
    special: [uspstf-cervical-2018/excluded]
    other: [uspstf-cervical-2018/excluded]
    hyst: [uspstf-cervical-2018/hyst]
    age: [uspstf-cervical-2018/young, uspstf-cervical-2018/older, uspstf-cervical-2018/under21, uspstf-cervical-2018/over65]
    no: [uspstf-cervical-2018/under21, uspstf-cervical-2018/hyst, uspstf-cervical-2018/over65]
    cyto: [uspstf-cervical-2018/young]
    hpv: [uspstf-cervical-2018/older]
    adeq: [uspstf-cervical-2018/over65, uspstf-cervical-2018/adequate]
    go: [uspstf-cervical-2018/adequate]
columns:
  - kind: text
    id: tx
    title: Diagram
    items:
      - { id: body, body: true, title: "Cervical cancer: screening" }
  - { kind: evidence, id: ev, title: Recommendations }
  - kind: anatomy
    id: an
    title: Anatomy
    model: female-ta98
    items:
      - { id: cervix, label: "Cervix of the uterus", latin: "cervix uteri", select: ["TA98FEMALE:A09.1.03.010"], view: front }
links:
  - { from: 'box:cyto', to: cervix, type: shown-on-body }
  - { from: 'box:hpv', to: cervix, type: shown-on-body }
---

```mermaid
flowchart TD
  start["Woman or other person with a cervix, without symptoms"]
  special{"HIV, weak immunity, exposure to diethylstilbestrol, or treated high-grade lesion?"}
  other(["Outside this recommendation: specialist plan"])
  hyst{"Cervix removed?"}
  age{"Age?"}
  no(["Do not screen"])
  cyto(["Cytology every 3 years"])
  hpv(["Cytology every 3 years, HPV test every 5, or both every 5"])
  adeq{"Adequate screening before, and not at high risk?"}
  go(["Continue until screening is adequate"])
  start --> special
  special -->|"yes"| other
  special -->|"no"| hyst
  hyst -->|"yes"| no
  hyst -->|"no"| age
  age -->|"under 21"| no
  age -->|"21 to 29"| cyto
  age -->|"30 to 65"| hpv
  age -->|"over 65"| adeq
  adeq -->|"yes"| no
  adeq -->|"no"| go
```
