---
title: "Sore throat: group A strep"
license: cdc-public-domain
diagram:
  summary: "When to test, when a culture follows, and the antibiotics."
  topic: Infections
  status: draft
  drafted: 2026-12-27
  conditions: [{ name: Pharyngitis }, { name: Streptococcal infections }]
  specialties: [General practice, Paediatrics, Otorhinolaryngology]
  systems: [Respiratory system]
  stages: [Diagnosis, Treatment]
  patients: [Children, Adults]
  boxes:
    start: none
    viral: [cdc-strep-2025/viral]
    no: [cdc-strep-2025/viral]
    test: [cdc-strep-2025/test]
    pos: [cdc-strep-2025/test]
    child: [cdc-strep-2025/culture]
    culture: [cdc-strep-2025/culture]
    none: [cdc-strep-2025/culture]
    allergy: [cdc-strep-2025/allergy]
    pen: [cdc-strep-2025/drugs]
    imm: [cdc-strep-2025/allergy]
    ceph: [cdc-strep-2025/allergy]
    mac: [cdc-strep-2025/allergy]
columns:
  - kind: text
    id: tx
    title: Diagram
    items:
      - { id: body, body: true, title: "Sore throat: group A strep" }
  - { kind: evidence, id: ev, title: Recommendations }
  - kind: anatomy
    id: an
    title: Anatomy
    items:
      - { id: oropharynx, label: "Throat (oropharynx)", latin: "pars oralis pharyngis", select: ["ZA:Oropharynx"], view: side }
links:
  - { from: 'box:test', to: oropharynx, type: shown-on-body }
---

```mermaid
flowchart TD
  start["Sore throat"]
  viral{"Clear viral symptoms?"}
  no(["No test, no antibiotic"])
  test["Rapid antigen test"]
  pos{"Positive?"}
  child{"Child over 3?"}
  culture{"Throat culture positive?"}
  none(["No antibiotic"])
  allergy{"Penicillin allergy?"}
  pen(["Penicillin V or amoxicillin for 10 days, or one injection"])
  imm{"Immediate reaction?"}
  ceph(["Cephalexin or cefadroxil for 10 days"])
  mac(["Clindamycin or clarithromycin for 10 days, or azithromycin for 5"])
  start --> viral
  viral -->|"yes"| no
  viral -->|"no"| test
  test --> pos
  pos -->|"yes"| allergy
  pos -->|"no"| child
  child -->|"no"| none
  child -->|"yes"| culture
  culture -->|"no"| none
  culture -->|"yes"| allergy
  allergy -->|"no"| pen
  allergy -->|"yes"| imm
  imm -->|"no"| ceph
  imm -->|"yes"| mac
```
