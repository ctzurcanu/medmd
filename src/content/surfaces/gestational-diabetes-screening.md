---
title: "Gestational diabetes: screening"
license: uspstf
diagram:
  summary: "When and how pregnant women are tested for diabetes, and what follows."
  topic: Pregnancy and newborn
  status: draft
  drafted: 2026-12-27
  conditions: [{ name: "Diabetes, gestational" }]
  specialties: [Obstetrics, Endocrinology, General practice]
  systems: [Endocrine system, Reproductive system]
  stages: [Screening, Treatment]
  patients: [Pregnant women]
  boxes:
    start: none
    week: [uspstf-gestational-diabetes-2021/screen, uspstf-gestational-diabetes-2021/early]
    wait: [uspstf-gestational-diabetes-2021/early]
    how: [uspstf-gestational-diabetes-2021/tests]
    one: [uspstf-gestational-diabetes-2021/tests]
    two: [uspstf-gestational-diabetes-2021/tests]
    pos: [uspstf-gestational-diabetes-2021/tests]
    usual: [uspstf-gestational-diabetes-2021/screen]
    life: [uspstf-gestational-diabetes-2021/positive]
    control: [uspstf-gestational-diabetes-2021/positive]
    keep: [uspstf-gestational-diabetes-2021/positive]
    med: [uspstf-gestational-diabetes-2021/positive]
columns:
  - kind: text
    id: tx
    title: Diagram
    items:
      - { id: body, body: true, title: "Gestational diabetes: screening" }
  - { kind: evidence, id: ev, title: Recommendations }
  - kind: anatomy
    id: an
    title: Anatomy
    model: female-ta98
    items:
      - { id: uterus, label: "Uterus", latin: "uterus", select: ["TA98FEMALE:A09.1.03.001"], view: front }
links:
  - { from: 'box:start', to: uterus, type: shown-on-body }
---

```mermaid
flowchart TD
  start["Pregnant, without known diabetes"]
  week{"24 weeks or later?"}
  wait["Before 24 weeks: evidence insufficient, clinical judgement"]
  how{"Which approach?"}
  one["One step: 75 g tolerance test"]
  two["Two steps: 50 g challenge, then 100 g tolerance test"]
  pos{"Test positive?"}
  usual(["Usual pregnancy care"])
  life["Activity, diet, support and glucose monitoring"]
  control{"Glucose controlled?"}
  keep(["Continue"])
  med(["Add medication, closer surveillance"])
  start --> week
  week -->|"no"| wait
  wait -->|"at 24 weeks"| how
  week -->|"yes"| how
  how -->|"one step"| one
  how -->|"two steps"| two
  one --> pos
  two --> pos
  pos -->|"no"| usual
  pos -->|"yes"| life
  life --> control
  control -->|"yes"| keep
  control -->|"no"| med
```
