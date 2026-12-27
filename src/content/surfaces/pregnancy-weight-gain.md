---
title: "Healthy weight gain in pregnancy: counselling"
license: uspstf
diagram:
  summary: "When counselling on weight gain is offered in pregnancy."
  topic: Pregnancy and newborn
  status: draft
  drafted: 2026-12-27
  conditions: [{ name: Gestational weight gain }]
  specialties: [Obstetrics, General practice, Nutrition]
  systems: [Reproductive system, Endocrine system]
  stages: [Prevention]
  patients: [Pregnant women, Adolescents]
  boxes:
    start: [uspstf-weight-pregnancy-2021/counsel]
    offer: [uspstf-weight-pregnancy-2021/counsel]
    when: [uspstf-weight-pregnancy-2021/when]
    track: [uspstf-weight-pregnancy-2021/when]
    stop: [uspstf-weight-pregnancy-2021/when]
columns:
  - kind: text
    id: tx
    title: Diagram
    items:
      - { id: body, body: true, title: "Healthy weight gain in pregnancy: counselling" }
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
  start["Pregnant adult or adolescent"]
  offer["Offer behavioural counselling on healthy weight gain"]
  when["Start around the end of the first trimester"]
  track["Continue through pregnancy"]
  stop(["Ends before delivery"])
  start --> offer
  offer --> when
  when --> track
  track --> stop
```
