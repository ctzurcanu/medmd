---
title: "Depression in children and adolescents: screening"
license: uspstf
diagram:
  summary: "Which children are screened for depression, and what follows a positive screen."
  topic: Children and adolescents
  anamnesis: Children and adolescents
  status: draft
  drafted: 2026-12-27
  conditions: [{ name: Depressive disorder }, { name: Suicide }]
  specialties: [Paediatrics, Psychiatry]
  systems: [Nervous system]
  stages: [Screening, Diagnosis, Treatment]
  patients: [Children, Adolescents]
  boxes:
    start: none
    age: [uspstf-depression-children-2022/teens, uspstf-depression-children-2022/younger]
    unsure: [uspstf-depression-children-2022/younger, uspstf-depression-children-2022/suicide]
    tool: [uspstf-depression-children-2022/teens, uspstf-depression-children-2022/tools]
    pos: [uspstf-depression-children-2022/tools]
    again: [uspstf-depression-children-2022/tools]
    assess: [uspstf-depression-children-2022/positive]
    dep: [uspstf-depression-children-2022/positive]
    care: [uspstf-depression-children-2022/positive]
    monitor: [uspstf-depression-children-2022/positive]
columns:
  - kind: text
    id: tx
    title: Diagram
    items:
      - { id: body, body: true, title: "Depression in children and adolescents: screening" }
  - { kind: evidence, id: ev, title: Recommendations }
links: []
---

```mermaid
flowchart TD
  start["Child or adolescent without a known depression"]
  age{"12 to 18 years old?"}
  unsure(["Evidence insufficient: clinical judgement"])
  tool["Questionnaire: PHQ-A or CES-D"]
  pos{"Screen positive?"}
  again(["Screen again by judgement"])
  assess["Further questions or diagnostic interview"]
  dep{"Depression confirmed?"}
  care["Treatment"]
  monitor(["Close monitoring when on an antidepressant"])
  start --> age
  age -->|"11 or younger"| unsure
  age -->|"yes"| tool
  tool --> pos
  pos -->|"no"| again
  pos -->|"yes"| assess
  assess --> dep
  dep -->|"no"| again
  dep -->|"yes"| care
  care --> monitor
```

**Suicide risk.** The missing evidence is about screening everyone. A young person who shows signs of risk needs an assessment at once.
