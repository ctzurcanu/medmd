---
title: "Vision in young children: screening"
license: uspstf
diagram:
  summary: "When young children have their eyes checked, and what follows."
  topic: Children and adolescents
  status: draft
  drafted: 2026-12-27
  conditions: [{ name: Amblyopia }, { name: Strabismus }]
  specialties: [Paediatrics, Ophthalmology, General practice]
  systems: [Sense organs]
  stages: [Screening, Diagnosis]
  patients: [Children]
  boxes:
    start: none
    age: [uspstf-vision-2017/older, uspstf-vision-2017/younger]
    unsure: [uspstf-vision-2017/younger]
    test: [uspstf-vision-2017/older, uspstf-vision-2017/tests]
    pos: [uspstf-vision-2017/tests]
    refer: [uspstf-vision-2017/positive]
    treat: [uspstf-vision-2017/positive]
    done: [uspstf-vision-2017/older]
columns:
  - kind: text
    id: tx
    title: Diagram
    items:
      - { id: body, body: true, title: "Vision in young children: screening" }
  - { kind: evidence, id: ev, title: Recommendations }
  - kind: anatomy
    id: an
    title: Anatomy
    items:
      - { id: eyes, label: "Eyes", latin: "bulbi oculi", select: ["LOCAL:bilateral-eyes"], view: front }
links:
  - { from: 'box:test', to: eyes, type: shown-on-body }
---

```mermaid
flowchart TD
  start["Child of 6 months to 5 years"]
  age{"3 or older?"}
  unsure(["Evidence insufficient: clinical judgement"])
  test["Vision test, at least once between 3 and 5"]
  pos{"Problem found?"}
  refer["Refer for a complete eye examination"]
  treat(["Treatment when confirmed"])
  done(["No further routine test needed"])
  start --> age
  age -->|"no"| unsure
  age -->|"yes"| test
  test --> pos
  pos -->|"yes"| refer
  refer --> treat
  pos -->|"no"| done
```
