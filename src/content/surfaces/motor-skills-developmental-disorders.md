---
title: "Motor skills in children with coordination disorder or cerebral palsy"
license: cc-by-nc-sa-3.0-igo
diagram:
  summary: "Practising specific tasks and adapting physical activity to the child."
  topic: Children and adolescents
  status: draft
  drafted: 2026-12-30
  conditions: [{ name: "Developmental coordination disorder" }, { name: "Cerebral palsy" }]
  specialties: [Paediatrics, Rehabilitation, Neurology]
  systems: [Nervous system]
  stages: [Treatment]
  patients: [Children, Adolescents]
  boxes:
    start: [who-mhgap-2023/CAMH3.10, who-mhgap-2023/CAMH3.11]
    task: [who-mhgap-2023/CAMH3.10]
    training: [who-mhgap-2023/CAMH3.10-practice]
    match_: [who-mhgap-2023/CAMH3.10-practice]
    exercise: [who-mhgap-2023/CAMH3.11]
    form: [who-mhgap-2023/CAMH3.11-access]
    barriers: [who-mhgap-2023/CAMH3.11-access]
    adjust: [who-mhgap-2023/CAMH3.11-access]
columns:
  - kind: text
    id: tx
    title: Diagram
    items:
      - { id: body, body: true, title: "Motor skills in children with coordination disorder or cerebral palsy" }
  - { kind: evidence, id: ev, title: Recommendations }
  - kind: anatomy
    id: an
    title: Anatomy
    items:
      - { id: brain, label: Brain, select: ['ZA:collection:Brain'], view: side }
links:
  - { from: 'box:start', to: brain, type: shown-on-body }
---

```mermaid
flowchart TD
  start{"Which condition affects<br/>movement and daily tasks?"}
  start -->|coordination disorder| task["For children, consider practising<br/>the specific task they want to learn"]
  task --> training["Consider whether a specialist<br/>needs to guide practice"]
  training --> match_["Practise under conditions close<br/>to the child’s learning environment"]
  start -->|cerebral palsy| exercise["Offer children and adolescents<br/>a structured exercise programme"]
  exercise --> form["Choose activities together,<br/>individually or with others"]
  form --> barriers["Look for barriers to access,<br/>including physical obstacles"]
  barriers --> adjust["Adapt the effort and format to<br/>the young person’s needs"]
```

Point at a box to see its supporting recommendation.

The coordination studies involved children aged 5–12. WHO rates the evidence for task practice as very uncertain.
