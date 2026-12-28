---
title: "Anxiety in adults: screening"
license: uspstf
diagram:
  summary: "Which adults are screened for anxiety disorders, and what follows a positive screen."
  topic: Mental health and substance use
  anamnesis: Mental health questions
  status: draft
  drafted: 2026-12-27
  conditions: [{ name: Anxiety disorders }]
  specialties: [General practice, Psychiatry]
  systems: [Nervous system]
  stages: [Screening, Diagnosis]
  patients: [Adults, Older adults, Pregnant women]
  boxes:
    start: none
    age: [uspstf-anxiety-adults-2023/adults, uspstf-anxiety-adults-2023/older]
    unsure: [uspstf-anxiety-adults-2023/older]
    tool: [uspstf-anxiety-adults-2023/adults, uspstf-anxiety-adults-2023/tools]
    pos: [uspstf-anxiety-adults-2023/tools]
    again: [uspstf-anxiety-adults-2023/tools]
    assess: [uspstf-anxiety-adults-2023/positive]
    disorder: [uspstf-anxiety-adults-2023/positive]
    care: [uspstf-anxiety-adults-2023/positive]
columns:
  - kind: text
    id: tx
    title: Diagram
    items:
      - { id: body, body: true, title: "Anxiety in adults: screening" }
  - { kind: evidence, id: ev, title: Recommendations }
links: []
---

```mermaid
flowchart TD
  start["Adult without a known anxiety disorder"]
  age{"64 or younger, or pregnant or postpartum?"}
  unsure(["Evidence insufficient: clinical judgement"])
  tool["Brief questionnaire, such as GAD-2 or GAD-7"]
  pos{"Screen positive?"}
  again(["Screen again by judgement: best interval unknown"])
  assess["Diagnostic assessment"]
  disorder{"Anxiety disorder confirmed?"}
  care(["Evidence-based care: offer or refer"])
  start --> age
  age -->|"no"| unsure
  age -->|"yes"| tool
  tool --> pos
  pos -->|"no"| again
  pos -->|"yes"| assess
  assess --> disorder
  disorder -->|"yes"| care
  disorder -->|"no"| again
```
