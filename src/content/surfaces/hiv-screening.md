---
title: "HIV: screening"
license: uspstf
diagram:
  summary: "Who is tested for HIV, in which order the tests come, and what follows."
  topic: Infections
  status: draft
  drafted: 2026-12-27
  conditions: [{ name: HIV infections }]
  specialties: [General practice, Infectious diseases, Obstetrics]
  systems: [Immune system]
  stages: [Screening, Diagnosis]
  patients: [Adults, Adolescents, Pregnant women]
  boxes:
    start: none
    who: [uspstf-hiv-screening-2019/general, uspstf-hiv-screening-2019/pregnant]
    no: [uspstf-hiv-screening-2019/general]
    ag: [uspstf-hiv-screening-2019/test]
    re: [uspstf-hiv-screening-2019/test]
    sup: [uspstf-hiv-screening-2019/test]
    nat: [uspstf-hiv-screening-2019/test]
    care: [uspstf-hiv-screening-2019/positive]
    risk: [uspstf-hiv-screening-2019/repeat]
    again: [uspstf-hiv-screening-2019/repeat]
    prep: none
    done: [uspstf-hiv-screening-2019/general]
columns:
  - kind: text
    id: tx
    title: Diagram
    items:
      - { id: body, body: true, title: "HIV: screening" }
  - { kind: evidence, id: ev, title: Recommendations }
links: []
---

```mermaid
flowchart TD
  start["Person without known HIV"]
  who{"15 to 65, pregnant, or at increased risk?"}
  no(["No routine screening"])
  ag["Antigen/antibody test; a rapid one in labour"]
  re{"Reactive?"}
  sup{"Supplemental test?"}
  nat{"HIV-1 nucleic acid found?"}
  care(["Link to care and antiretroviral treatment"])
  risk{"Increased risk?"}
  again(["Repeat; in pregnancy, in the third trimester"])
  prep["Medicines to prevent HIV"]
  done(["No infection found"])
  start --> who
  who -->|"no"| no
  who -->|"yes"| ag
  ag --> re
  re -->|"yes"| sup
  sup -->|"reactive"| care
  sup -->|"nonreactive or unclear"| nat
  nat -->|"yes"| care
  nat -->|"no"| risk
  re -->|"no"| risk
  risk -->|"yes"| prep
  prep --> again
  risk -->|"no"| done
  click prep "/diagrams/hiv-prep"
```
