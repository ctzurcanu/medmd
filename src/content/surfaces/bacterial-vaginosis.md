---
title: "Bacterial vaginosis: diagnosis and treatment"
license: cdc-public-domain
diagram:
  summary: "The criteria, who is treated, and the choice of courses."
  topic: Sexual health
  status: draft
  drafted: 2026-12-27
  conditions: [{ name: "Vaginosis, bacterial" }]
  specialties: [Gynaecology, General practice]
  systems: [Reproductive system]
  stages: [Diagnosis, Treatment, Follow-up]
  patients: [Women, Pregnant women]
  boxes:
    start: [cdc-bv-2021/treat]
    crit: [cdc-bv-2021/diagnosis]
    other: [cdc-bv-2021/diagnosis]
    preg: [cdc-bv-2021/pregnancy]
    avoid: [cdc-bv-2021/pregnancy]
    choice: [cdc-bv-2021/regimen]
    alt: [cdc-bv-2021/alternative]
    gone: [cdc-bv-2021/follow]
    done: [cdc-bv-2021/follow]
    again: [cdc-bv-2021/follow]
columns:
  - kind: text
    id: tx
    title: Diagram
    items:
      - { id: body, body: true, title: "Bacterial vaginosis: diagnosis and treatment" }
  - { kind: evidence, id: ev, title: Recommendations }
  - kind: anatomy
    id: an
    title: Anatomy
    model: female-ta98
    items:
      - { id: vagina, label: "Vagina", latin: "vagina", select: ["TA98FEMALE:A09.1.04.001"], view: front }
links:
  - { from: 'box:crit', to: vagina, type: shown-on-body }
---

```mermaid
flowchart TD
  start["Woman with vaginal symptoms"]
  crit{"Three of four: thin discharge, clue cells, pH over 4.5, whiff test?"}
  other(["Look for another cause"])
  preg{"Pregnant?"}
  avoid["Metronidazole by mouth is acceptable; avoid tinidazole"]
  choice["Metronidazole by mouth or gel, or clindamycin cream"]
  alt["If unsuitable: clindamycin, secnidazole or tinidazole"]
  gone{"Symptoms gone?"}
  done(["No visit needed; partners not treated"])
  again(["First recurrence: the same course can be repeated"])
  start --> crit
  crit -->|"no"| other
  crit -->|"yes"| preg
  preg -->|"yes"| avoid
  preg -->|"no"| choice
  choice --> gone
  choice --> alt
  alt --> gone
  avoid --> gone
  gone -->|"yes"| done
  gone -->|"no"| again
```
