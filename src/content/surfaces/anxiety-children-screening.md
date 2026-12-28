---
title: "Anxiety in children and adolescents: screening"
license: uspstf
diagram:
  summary: "Which children are screened for anxiety, and what follows a positive screen."
  topic: Children and adolescents
  anamnesis: Children and adolescents
  status: draft
  drafted: 2026-12-27
  conditions: [{ name: Anxiety disorders }]
  specialties: [Paediatrics, Psychiatry]
  systems: [Nervous system]
  stages: [Screening, Diagnosis, Treatment]
  patients: [Children, Adolescents]
  boxes:
    start: none
    age: [uspstf-anxiety-children-2022/older, uspstf-anxiety-children-2022/younger]
    unsure: [uspstf-anxiety-children-2022/younger]
    tool: [uspstf-anxiety-children-2022/older, uspstf-anxiety-children-2022/tools]
    pos: [uspstf-anxiety-children-2022/tools]
    again: [uspstf-anxiety-children-2022/tools]
    assess: [uspstf-anxiety-children-2022/positive]
    disorder: [uspstf-anxiety-children-2022/positive]
    care: [uspstf-anxiety-children-2022/positive]
columns:
  - kind: text
    id: tx
    title: Diagram
    items:
      - { id: body, body: true, title: "Anxiety in children and adolescents: screening" }
  - { kind: evidence, id: ev, title: Recommendations }
links: []
---

```mermaid
flowchart TD
  start["Child or adolescent without a known anxiety disorder"]
  age{"8 to 18 years old?"}
  unsure(["Evidence insufficient: clinical judgement"])
  tool["Questionnaire, such as SCARED"]
  pos{"Screen positive?"}
  again(["Screen again by judgement: best interval unknown"])
  assess["Confirming assessment"]
  disorder{"Anxiety disorder confirmed?"}
  care(["Psychotherapy, medication, both, or collaborative care"])
  start --> age
  age -->|"7 or younger"| unsure
  age -->|"yes"| tool
  tool --> pos
  pos -->|"no"| again
  pos -->|"yes"| assess
  assess --> disorder
  disorder -->|"yes"| care
  disorder -->|"no"| again
```
