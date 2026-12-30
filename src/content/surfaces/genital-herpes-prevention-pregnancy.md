---
title: "Preventing genital herpes in pregnancy"
license: ogl-canada
diagram:
  summary: "Use the history of both partners to discuss herpes simplex virus exposure during pregnancy."
  topic: Pregnancy and newborn
  status: draft
  drafted: 2026-12-30
  conditions: [{ name: "Genital herpes in pregnancy" }]
  specialties: ["Obstetrics", "Infectious diseases"]
  systems: ["Reproductive system"]
  stages: ["Prevention"]
  patients: ["Pregnant women"]
  boxes:
    start: [phac-herpes-prevention-2021/counsel]
    known: [phac-herpes-prevention-2021/exposure]
    advice: [phac-herpes-prevention-2021/exposure]
    possible: [phac-herpes-prevention-2021/barriers]
    abstain: [phac-herpes-prevention-2021/exposure]
    barrier: [phac-herpes-prevention-2021/barriers]
    past: [phac-herpes-prevention-2021/partners]
    none: [phac-herpes-prevention-2021/partners]
    select: [phac-herpes-prevention-2021/partners]
columns:
  - kind: text
    id: tx
    title: Diagram
    items:
      - { id: body, body: true, title: "Preventing genital herpes in pregnancy" }
  - { kind: evidence, id: ev, title: Recommendations }
  - kind: anatomy
    id: an
    title: Anatomy
    model: female-ta98
    items:
      - { id: uterus, label: "Uterus", select: ["TA98FEMALE:A09.1.03.001"], view: front }
links:
  - { from: 'box:start', to: uterus, type: shown-on-body }
---

```mermaid
flowchart TD
  start["Discuss symptoms and HSV exposure in pregnancy"]
  known{"Known susceptibility and partner with oral or genital herpes?"}
  advice["Advise partner suppression and avoiding oral and genital sex"]
  possible{"Avoiding contact feasible?"}
  barrier["Suggest condoms and dental dams"]
  past{"Either partner has a history of genital lesions?"}
  none["No routine screening on this history"]
  select["Consider selective partner testing if it would guide prevention"]
  abstain["Avoid oral and genital contact during pregnancy"]
  start --> known
  known -->|Yes| advice
  advice --> possible
  possible -->|Yes| abstain
  possible -->|No| barrier
  known -->|No| past
  past -->|No| none
  past -->|Yes| select
```

For prevention during pregnancy under Canadian guidance. HSV means herpes simplex virus. A first genital episode in pregnancy requires prompt clinical treatment and obstetric assessment, particularly in the third trimester.
