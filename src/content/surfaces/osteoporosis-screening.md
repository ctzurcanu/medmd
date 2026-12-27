---
title: "Osteoporosis: screening"
license: uspstf
diagram:
  summary: "Who has a bone density scan, and how younger women are selected."
  topic: "Bones, joints and pain"
  status: draft
  drafted: 2026-12-27
  conditions: [{ name: Osteoporosis }, { name: "Fractures, bone" }]
  specialties: [General practice, Geriatrics, Endocrinology, Rheumatology]
  systems: [Musculoskeletal system]
  stages: [Screening, Diagnosis]
  patients: [Women, Men, Older adults]
  boxes:
    start: none
    sex: [uspstf-osteoporosis-2025/women65, uspstf-osteoporosis-2025/men]
    unsure: [uspstf-osteoporosis-2025/men]
    age: [uspstf-osteoporosis-2025/women65]
    meno: [uspstf-osteoporosis-2025/younger, uspstf-osteoporosis-2025/risk]
    tool: [uspstf-osteoporosis-2025/risk]
    no: [uspstf-osteoporosis-2025/younger]
    dxa: [uspstf-osteoporosis-2025/women65, uspstf-osteoporosis-2025/younger, uspstf-osteoporosis-2025/test]
    op: [uspstf-osteoporosis-2025/test]
    treat: [uspstf-osteoporosis-2025/positive]
    later: [uspstf-osteoporosis-2025/test]
columns:
  - kind: text
    id: tx
    title: Diagram
    items:
      - { id: body, body: true, title: "Osteoporosis: screening" }
  - { kind: evidence, id: ev, title: Recommendations }
  - kind: anatomy
    id: an
    title: Anatomy
    items:
      - { id: hip-bone, label: "Hip bone", latin: "os coxae", select: ["TA98BODY:A02.5.01.001"], view: front }
      - { id: lumbar-spine, label: "Lumbar vertebrae", latin: "vertebrae lumbales", select: ["ZA:collection:Lumbar vertebrae"], view: back }
links:
  - { from: 'box:dxa', to: hip-bone, type: shown-on-body }
  - { from: 'box:dxa', to: lumbar-spine, type: shown-on-body }
---

```mermaid
flowchart TD
  start["Adult without osteoporosis or a fragility fracture"]
  sex{"Woman?"}
  unsure(["Men: evidence insufficient, clinical judgement"])
  age{"65 or older?"}
  meno{"Postmenopausal, with one risk factor or more?"}
  tool{"Increased risk by a tool: ORAI, OST or FRAX?"}
  no(["Do not screen now"])
  dxa["Bone density by central DXA"]
  op{"Osteoporosis?"}
  treat(["Evaluate, counsel, offer treatment"])
  later(["Repeat by judgement: no set interval"])
  start --> sex
  sex -->|"no"| unsure
  sex -->|"yes"| age
  age -->|"yes"| dxa
  age -->|"no"| meno
  meno -->|"no"| no
  meno -->|"yes"| tool
  tool -->|"no"| no
  tool -->|"yes"| dxa
  dxa --> op
  op -->|"yes"| treat
  op -->|"no"| later
```
