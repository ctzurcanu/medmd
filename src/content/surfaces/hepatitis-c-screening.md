---
title: "Hepatitis C: screening"
license: uspstf
diagram:
  summary: "Who is tested for hepatitis C, with which tests, and what follows."
  topic: Infections
  status: draft
  drafted: 2026-12-27
  conditions: [{ name: Hepatitis C }]
  specialties: [General practice, Infectious diseases, Hepatology]
  systems: [Digestive system]
  stages: [Screening, Diagnosis, Treatment]
  patients: [Adults, Adolescents, Older adults]
  boxes:
    start: none
    age: [uspstf-hepatitis-c-2020/screen]
    risk: [uspstf-hepatitis-c-2020/others]
    no: [uspstf-hepatitis-c-2020/screen]
    ab: [uspstf-hepatitis-c-2020/test]
    abpos: [uspstf-hepatitis-c-2020/test]
    rna: [uspstf-hepatitis-c-2020/test]
    treat: [uspstf-hepatitis-c-2020/positive]
    cont: [uspstf-hepatitis-c-2020/test]
    again: [uspstf-hepatitis-c-2020/test]
    done: [uspstf-hepatitis-c-2020/test]
columns:
  - kind: text
    id: tx
    title: Diagram
    items:
      - { id: body, body: true, title: "Hepatitis C: screening" }
  - { kind: evidence, id: ev, title: Recommendations }
  - kind: anatomy
    id: an
    title: Anatomy
    items:
      - { id: liver, label: "Liver", latin: "hepar", select: ["ZA:Liver"], view: front }
links:
  - { from: 'box:rna', to: liver, type: shown-on-body }
---

```mermaid
flowchart TD
  start["Person without known hepatitis C"]
  age{"18 to 79 years old?"}
  risk{"At high risk?"}
  no(["No routine screening"])
  ab["Antibody test (anti-HCV)"]
  abpos{"Antibodies found?"}
  rna{"HCV RNA found by PCR?"}
  treat(["Evaluate, then direct-acting antivirals for 8 to 12 weeks"])
  cont{"Risk continues?"}
  again(["Repeat periodically"])
  done(["Once is enough"])
  start --> age
  age -->|"yes"| ab
  age -->|"no"| risk
  risk -->|"yes"| ab
  risk -->|"no"| no
  ab --> abpos
  abpos -->|"yes"| rna
  rna -->|"yes"| treat
  abpos -->|"no"| cont
  rna -->|"no"| cont
  cont -->|"yes"| again
  cont -->|"no"| done
```
