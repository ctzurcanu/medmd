---
title: "Chlamydia and gonorrhoea: screening"
license: uspstf
diagram:
  summary: "Who is tested for chlamydia and gonorrhoea without symptoms."
  topic: Sexual health
  status: draft
  drafted: 2026-12-27
  conditions: [{ name: Chlamydia infections }, { name: Gonorrhea }]
  specialties: [General practice, Gynaecology, Infectious diseases]
  systems: [Reproductive system, Urinary system]
  stages: [Screening]
  patients: [Women, Men, Adolescents, Pregnant women]
  boxes:
    start: none
    sex: [uspstf-chlamydia-gonorrhoea-2021/women, uspstf-chlamydia-gonorrhoea-2021/men]
    unsure: [uspstf-chlamydia-gonorrhoea-2021/men]
    age: [uspstf-chlamydia-gonorrhoea-2021/women]
    risk: [uspstf-chlamydia-gonorrhoea-2021/women, uspstf-chlamydia-gonorrhoea-2021/risk]
    no: [uspstf-chlamydia-gonorrhoea-2021/women]
    test: [uspstf-chlamydia-gonorrhoea-2021/women, uspstf-chlamydia-gonorrhoea-2021/test]
    pos: [uspstf-chlamydia-gonorrhoea-2021/test]
    ct: none
    gc: none
    again: [uspstf-chlamydia-gonorrhoea-2021/test]
columns:
  - kind: text
    id: tx
    title: Diagram
    items:
      - { id: body, body: true, title: "Chlamydia and gonorrhoea: screening" }
  - { kind: evidence, id: ev, title: Recommendations }
  - kind: anatomy
    id: an
    title: Anatomy
    model: female-ta98
    items:
      - { id: cervix, label: "Cervix of the uterus", latin: "cervix uteri", select: ["TA98FEMALE:A09.1.03.010"], view: front }
links:
  - { from: 'box:test', to: cervix, type: shown-on-body }
---

```mermaid
flowchart TD
  start["Sexually active, without symptoms"]
  sex{"Woman or pregnant person?"}
  unsure(["Men: evidence insufficient, clinical judgement"])
  age{"24 or younger?"}
  risk{"At increased risk?"}
  no(["No routine screening"])
  test["Test for both infections: amplification test on one specimen"]
  pos{"Which is positive?"}
  ct(["Treating chlamydia"])
  gc(["Treating gonorrhoea"])
  again(["None: test again when risk is new or persists"])
  start --> sex
  sex -->|"no"| unsure
  sex -->|"yes"| age
  age -->|"yes"| test
  age -->|"no"| risk
  risk -->|"yes"| test
  risk -->|"no"| no
  test --> pos
  pos -->|"chlamydia"| ct
  pos -->|"gonorrhoea"| gc
  pos -->|"none"| again
  click ct "/diagrams/chlamydia-treatment"
  click gc "/diagrams/gonorrhoea-treatment"
```
