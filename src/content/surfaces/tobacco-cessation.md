---
title: "Tobacco in adults: help to stop"
license: uspstf
diagram:
  summary: "What is offered to adults who use tobacco, in and outside pregnancy."
  topic: Mental health and substance use
  status: draft
  drafted: 2026-12-27
  conditions: [{ name: Tobacco use disorder }, { name: Smoking cessation }]
  specialties: [General practice, Pulmonology, Obstetrics]
  systems: [Respiratory system, Cardiovascular system]
  stages: [Screening, Treatment]
  patients: [Adults, Pregnant women]
  boxes:
    start: [uspstf-tobacco-adults-2021/adults, uspstf-tobacco-adults-2021/pregnant]
    use: [uspstf-tobacco-adults-2021/adults]
    keep: [uspstf-tobacco-adults-2021/adults]
    advise: [uspstf-tobacco-adults-2021/adults, uspstf-tobacco-adults-2021/pregnant]
    preg: [uspstf-tobacco-adults-2021/pregnant]
    beh: [uspstf-tobacco-adults-2021/pregnant, uspstf-tobacco-adults-2021/pregnant-drugs]
    both: [uspstf-tobacco-adults-2021/adults]
    how: [uspstf-tobacco-adults-2021/how]
    ecig: [uspstf-tobacco-adults-2021/ecig]
columns:
  - kind: text
    id: tx
    title: Diagram
    items:
      - { id: body, body: true, title: "Tobacco in adults: help to stop" }
  - { kind: evidence, id: ev, title: Recommendations }
  - kind: anatomy
    id: an
    title: Anatomy
    items:
      - { id: lungs, label: "Lungs", latin: "pulmones", select: ["TA98PULMONARY:male:whole"], view: front }
links:
  - { from: 'box:use', to: lungs, type: shown-on-body }
---

```mermaid
flowchart TD
  start["Ask every adult about tobacco"]
  use{"Uses tobacco?"}
  keep(["Ask again at later visits"])
  advise["Advise to stop"]
  preg{"Pregnant?"}
  beh(["Behavioural support; medicines: evidence insufficient"])
  both["Behavioural support and medicine"]
  how(["Nicotine replacement, bupropion or varenicline, with 4 sessions or more"])
  ecig(["E-cigarettes: evidence insufficient, prefer proven methods"])
  start --> use
  use -->|"no"| keep
  use -->|"yes"| advise
  advise --> preg
  advise --> ecig
  preg -->|"yes"| beh
  preg -->|"no"| both
  both --> how
```
