---
title: "Hepatitis B: screening"
license: uspstf
diagram:
  summary: "Who is tested for hepatitis B outside pregnancy."
  topic: Infections
  status: draft
  drafted: 2026-12-27
  conditions: [{ name: Hepatitis B }]
  specialties: [General practice, Infectious diseases, Hepatology]
  systems: [Digestive system]
  stages: [Screening]
  patients: [Adults, Adolescents]
  boxes:
    start: none
    risk: [uspstf-hepatitis-b-2020/screen, uspstf-hepatitis-b-2020/risk]
    no: [uspstf-hepatitis-b-2020/screen]
    test: [uspstf-hepatitis-b-2020/test]
    pos: [uspstf-hepatitis-b-2020/test]
    care: none
    cont: [uspstf-hepatitis-b-2020/test]
    again: [uspstf-hepatitis-b-2020/test]
    done: [uspstf-hepatitis-b-2020/test]
columns:
  - kind: text
    id: tx
    title: Diagram
    items:
      - { id: body, body: true, title: "Hepatitis B: screening" }
  - { kind: evidence, id: ev, title: Recommendations }
  - kind: anatomy
    id: an
    title: Anatomy
    items:
      - { id: liver, label: "Liver", latin: "hepar", select: ["ZA:Liver"], view: front }
links:
  - { from: 'box:pos', to: liver, type: shown-on-body }
---

```mermaid
flowchart TD
  start["Adolescent or adult, not pregnant"]
  risk{"At increased risk by birthplace, HIV, injection drugs, sex or contacts?"}
  no(["No routine screening"])
  test["HBsAg, confirmed when reactive"]
  pos{"Positive?"}
  care(["Treating chronic hepatitis B"])
  cont{"Risk continues and vaccination not complete?"}
  again(["Repeat from time to time"])
  done(["No further tests"])
  start --> risk
  risk -->|"no"| no
  risk -->|"yes"| test
  test --> pos
  pos -->|"yes"| care
  pos -->|"no"| cont
  cont -->|"yes"| again
  cont -->|"no"| done
  click care "/diagrams/hepatitis-b-treatment"
```
