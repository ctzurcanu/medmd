---
title: "Breast cancer: screening"
license: uspstf
diagram:
  summary: "Who has mammography and how often, and what follows an abnormal result."
  topic: Cancer
  status: draft
  drafted: 2026-12-27
  conditions: [{ name: Breast neoplasms }]
  specialties: [General practice, Oncology, Radiology]
  systems: [Reproductive system]
  stages: [Screening, Diagnosis]
  patients: [Women, Older adults]
  boxes:
    start: none
    special: [uspstf-breast-screening-2024/excluded]
    other: [uspstf-breast-screening-2024/excluded]
    age: [uspstf-breast-screening-2024/screen, uspstf-breast-screening-2024/older]
    unsure: [uspstf-breast-screening-2024/older]
    mammo: [uspstf-breast-screening-2024/screen]
    abn: [uspstf-breast-screening-2024/abnormal]
    tests: [uspstf-breast-screening-2024/abnormal]
    dense: [uspstf-breast-screening-2024/dense]
    extra: [uspstf-breast-screening-2024/dense]
    again: [uspstf-breast-screening-2024/screen]
columns:
  - kind: text
    id: tx
    title: Diagram
    items:
      - { id: body, body: true, title: "Breast cancer: screening" }
  - { kind: evidence, id: ev, title: Recommendations }
  - kind: anatomy
    id: an
    title: Anatomy
    model: female-ta98
    items:
      - { id: breast, label: "Breast", latin: "mamma", select: ["TA98FEMALE:A16.0.02.001"], view: front }
links:
  - { from: 'box:mammo', to: breast, type: shown-on-body }
---

```mermaid
flowchart TD
  start["Woman of 40 or older without symptoms"]
  special{"BRCA or similar syndrome, chest radiation when young, or previous breast cancer or high-risk lesion?"}
  other(["Outside this recommendation: specialist plan"])
  age{"74 or younger?"}
  unsure(["Evidence insufficient: clinical judgement"])
  mammo["Mammography every 2 years"]
  abn{"Abnormal?"}
  tests(["Timely follow-up: more tests, biopsy when indicated"])
  dense{"Dense breasts?"}
  extra["Extra ultrasound or MRI: evidence insufficient"]
  again(["Next mammography in 2 years"])
  start --> special
  special -->|"yes"| other
  special -->|"no"| age
  age -->|"no"| unsure
  age -->|"yes"| mammo
  mammo --> abn
  abn -->|"yes"| tests
  abn -->|"no"| dense
  dense -->|"yes"| extra
  extra --> again
  dense -->|"no"| again
```
