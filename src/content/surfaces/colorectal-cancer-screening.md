---
title: "Colorectal cancer: screening"
license: uspstf
diagram:
  summary: "Who is screened from which age, with which tests, and how often."
  topic: Cancer
  status: draft
  drafted: 2026-12-27
  conditions: [{ name: Colorectal neoplasms }]
  specialties: [General practice, Gastroenterology, Oncology]
  systems: [Digestive system]
  stages: [Screening, Diagnosis]
  patients: [Adults, Older adults]
  boxes:
    start: none
    avg: [uspstf-colorectal-2021/average]
    other: [uspstf-colorectal-2021/average]
    age: [uspstf-colorectal-2021/main, uspstf-colorectal-2021/early, uspstf-colorectal-2021/late]
    offer: [uspstf-colorectal-2021/late]
    no: [uspstf-colorectal-2021/late]
    test: [uspstf-colorectal-2021/main, uspstf-colorectal-2021/early, uspstf-colorectal-2021/tests]
    stool: [uspstf-colorectal-2021/tests]
    look: [uspstf-colorectal-2021/tests]
    scope: [uspstf-colorectal-2021/tests]
    abn: [uspstf-colorectal-2021/abnormal]
    colo: [uspstf-colorectal-2021/abnormal]
    again: [uspstf-colorectal-2021/tests]
columns:
  - kind: text
    id: tx
    title: Diagram
    items:
      - { id: body, body: true, title: "Colorectal cancer: screening" }
  - { kind: evidence, id: ev, title: Recommendations }
  - kind: anatomy
    id: an
    title: Anatomy
    items:
      - { id: large-intestine, label: "Large intestine", latin: "intestinum crassum", select: ["HA:large-intestine"], view: front }
links:
  - { from: 'box:test', to: large-intestine, type: shown-on-body }
---

```mermaid
flowchart TD
  start["Adult of 45 or older without symptoms"]
  avg{"Average risk?"}
  other(["Outside this recommendation: specialist plan"])
  age{"Age?"}
  offer["Offer selectively, by health and preference"]
  no(["No screening"])
  test["Choose a test together"]
  stool["Stool test: FIT or HSgFOBT yearly, DNA-FIT every 1 to 3 years"]
  look["CT colonography or sigmoidoscopy every 5 years"]
  scope(["Colonoscopy every 10 years"])
  abn{"Abnormal?"}
  colo(["Colonoscopy"])
  again(["Repeat at the interval of the test"])
  start --> avg
  avg -->|"no"| other
  avg -->|"yes"| age
  age -->|"45 to 75"| test
  age -->|"76 to 85"| offer
  age -->|"86 or older"| no
  offer -->|"chosen"| test
  test --> stool
  test --> look
  test --> scope
  stool --> abn
  look --> abn
  abn -->|"yes"| colo
  abn -->|"no"| again
```
