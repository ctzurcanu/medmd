---
title: "HIV: preventive medicines before exposure (PrEP)"
license: uspstf
diagram:
  summary: "Who is offered PrEP, which tests come first, and the follow-up."
  topic: Infections
  status: draft
  drafted: 2026-12-27
  conditions: [{ name: HIV infections }]
  specialties: [General practice, Infectious diseases]
  systems: [Immune system, Reproductive system]
  stages: [Prevention, Follow-up]
  patients: [Adults, Adolescents]
  boxes:
    start: none
    risk: [uspstf-prep-2023/prescribe, uspstf-prep-2023/risk]
    no: [uspstf-prep-2023/risk]
    hiv: [uspstf-prep-2023/before]
    care: [uspstf-prep-2023/before]
    tests: [uspstf-prep-2023/before]
    choice: [uspstf-prep-2023/drugs]
    tdf: [uspstf-prep-2023/drugs]
    taf: [uspstf-prep-2023/drugs]
    cab: [uspstf-prep-2023/drugs]
    follow: [uspstf-prep-2023/follow]
columns:
  - kind: text
    id: tx
    title: Diagram
    items:
      - { id: body, body: true, title: "HIV: preventive medicines before exposure (PrEP)" }
  - { kind: evidence, id: ev, title: Recommendations }
  - kind: anatomy
    id: an
    title: Anatomy
    items:
      - { id: kidneys, label: "Kidneys", latin: "renes", select: ["ZA:Kidney.l", "ZA:Kidney.r"], view: back }
links:
  - { from: 'box:tests', to: kidneys, type: shown-on-body, note: "Tenofovir needs a check of kidney function" }
---

```mermaid
flowchart TD
  start["Person without HIV"]
  risk{"At increased risk, or asks for PrEP?"}
  no(["Not needed now"])
  hiv{"HIV test negative?"}
  care(["HIV found or possible: evaluate and treat"])
  tests["Kidney function, hepatitis B, other infections, pregnancy test"]
  choice{"Which drug fits?"}
  tdf["TDF/FTC by mouth"]
  taf["TAF/FTC by mouth: not for receptive vaginal sex"]
  cab["Cabotegravir by injection"]
  follow(["HIV test every 2 to 3 months, and regular STI tests"])
  start --> risk
  risk -->|"no"| no
  risk -->|"yes"| hiv
  hiv -->|"no"| care
  hiv -->|"yes"| tests
  tests --> choice
  choice --> tdf
  choice --> taf
  choice --> cab
  tdf --> follow
  taf --> follow
  cab --> follow
```
