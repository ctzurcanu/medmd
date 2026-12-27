---
title: "Asymptomatic bacteriuria: screening"
license: uspstf
diagram:
  summary: "Who has a urine culture without symptoms, and which result is treated."
  topic: Pregnancy and newborn
  status: draft
  drafted: 2026-12-27
  conditions: [{ name: Bacteriuria }, { name: Urinary tract infections }]
  specialties: [Obstetrics, General practice]
  systems: [Urinary system]
  stages: [Screening, Treatment]
  patients: [Adults, Pregnant women]
  boxes:
    start: none
    preg: [uspstf-bacteriuria-2019/pregnant, uspstf-bacteriuria-2019/others]
    no: [uspstf-bacteriuria-2019/others]
    culture: [uspstf-bacteriuria-2019/pregnant, uspstf-bacteriuria-2019/timing]
    count: [uspstf-bacteriuria-2019/cutoff]
    treat: [uspstf-bacteriuria-2019/cutoff]
    none: [uspstf-bacteriuria-2019/cutoff]
columns:
  - kind: text
    id: tx
    title: Diagram
    items:
      - { id: body, body: true, title: "Asymptomatic bacteriuria: screening" }
  - { kind: evidence, id: ev, title: Recommendations }
  - kind: anatomy
    id: an
    title: Anatomy
    model: female-ta98
    items:
      - { id: bladder, label: "Bladder", latin: "vesica urinaria", select: ["TA98FEMALE:A08.3.01.001"], view: front }
links:
  - { from: 'box:culture', to: bladder, type: shown-on-body }
---

```mermaid
flowchart TD
  start["Adult without urinary symptoms"]
  preg{"Pregnant?"}
  no(["Do not screen"])
  culture["Midstream urine culture at the first visit or at 12 to 16 weeks"]
  count{"Over 100,000 CFU/mL of one uropathogen, or over 10,000 of group B streptococcus?"}
  treat(["Treat with antibiotics"])
  none(["No treatment"])
  start --> preg
  preg -->|"no"| no
  preg -->|"yes"| culture
  culture --> count
  count -->|"yes"| treat
  count -->|"no"| none
```
