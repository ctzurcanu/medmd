---
title: "Hepatitis B in pregnancy: screening"
license: uspstf
diagram:
  summary: "Testing in every pregnancy, and the protection of the infant."
  topic: Pregnancy and newborn
  status: draft
  drafted: 2026-12-27
  conditions: [{ name: Hepatitis B }, { name: "Pregnancy complications, infectious" }]
  specialties: [Obstetrics, Infectious diseases, Paediatrics]
  systems: [Digestive system, Reproductive system]
  stages: [Screening, Prevention]
  patients: [Pregnant women, Newborns]
  boxes:
    start: [uspstf-hepatitis-b-pregnancy-2019/screen, uspstf-hepatitis-b-pregnancy-2019/timing]
    test: [uspstf-hepatitis-b-pregnancy-2019/screen]
    pos: [uspstf-hepatitis-b-pregnancy-2019/screen]
    risk: [uspstf-hepatitis-b-pregnancy-2019/timing]
    again: [uspstf-hepatitis-b-pregnancy-2019/timing]
    usual: [uspstf-hepatitis-b-pregnancy-2019/screen]
    dna: [uspstf-hepatitis-b-pregnancy-2019/positive]
    birth: [uspstf-hepatitis-b-pregnancy-2019/infant]
    series: [uspstf-hepatitis-b-pregnancy-2019/infant]
    check: [uspstf-hepatitis-b-pregnancy-2019/infant]
columns:
  - kind: text
    id: tx
    title: Diagram
    items:
      - { id: body, body: true, title: "Hepatitis B in pregnancy: screening" }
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
  start["First prenatal visit of every pregnancy"]
  test["HBsAg"]
  pos{"Positive?"}
  risk{"New or continuing risk?"}
  again["Test again on admission for delivery"]
  usual(["Usual care"])
  dna["HBV DNA, and refer to specialist care"]
  birth["Infant: vaccine and immune globulin within 12 hours"]
  series["Complete the vaccine series"]
  check(["Blood tests of the infant at 9 to 12 months"])
  start --> test
  test --> pos
  pos -->|"yes"| dna
  dna --> birth
  birth --> series
  series --> check
  pos -->|"no"| risk
  risk -->|"no"| usual
  risk -->|"yes"| again
  again -->|"positive"| birth
  again -->|"negative"| usual
```

A woman whose status is unknown at delivery is tested on admission.
