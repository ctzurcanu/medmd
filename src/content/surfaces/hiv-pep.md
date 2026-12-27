---
title: "HIV: medicines after an exposure (nPEP)"
license: cdc-public-domain
diagram:
  summary: "The first 72 hours after a possible exposure outside work, and the tests that follow."
  topic: Infections
  status: draft
  drafted: 2026-12-27
  conditions: [{ name: HIV infections }, { name: Post-exposure prophylaxis }]
  specialties: [Emergency medicine, Infectious diseases, General practice]
  systems: [Immune system]
  stages: [Prevention, Follow-up]
  patients: [Adults, Adolescents]
  boxes:
    start: none
    time: [cdc-npep-2025/when]
    late: [cdc-npep-2025/when]
    risk: [cdc-npep-2025/when, cdc-npep-2025/not]
    no: [cdc-npep-2025/not]
    source: [cdc-npep-2025/when, cdc-npep-2025/case]
    judge: [cdc-npep-2025/case]
    sup: [cdc-npep-2025/when]
    test: [cdc-npep-2025/start]
    drugs: [cdc-npep-2025/drugs]
    follow: [cdc-npep-2025/follow]
    cont: [cdc-npep-2025/prep]
    prep: none
    done: [cdc-npep-2025/follow]
columns:
  - kind: text
    id: tx
    title: Diagram
    items:
      - { id: body, body: true, title: "HIV: medicines after an exposure (nPEP)" }
  - { kind: evidence, id: ev, title: Recommendations }
links: []
---

```mermaid
flowchart TD
  start["Possible exposure to HIV outside work"]
  time{"Within 72 hours?"}
  late(["Too late for these medicines"])
  risk{"Substantial risk?"}
  no(["Not recommended"])
  source{"Status of the source?"}
  judge["Unknown: decide case by case, without delay"]
  sup(["Lasting viral suppression: outside the recommendation"])
  test["HIV test, first dose at once"]
  drugs["28 days of bictegravir- or dolutegravir-based treatment"]
  follow["Contact within 24 hours; HIV tests at 4 to 6 and 12 weeks"]
  cont{"Risk continues?"}
  prep(["Medicines to prevent HIV"])
  done(["Finish after the test at 12 weeks"])
  start --> time
  time -->|"no"| late
  time -->|"yes"| risk
  risk -->|"no"| no
  risk -->|"yes"| source
  source -->|"HIV, not suppressed"| test
  source -->|"unknown"| judge
  source -->|"suppressed"| sup
  judge --> test
  test --> drugs
  drugs --> follow
  follow --> cont
  cont -->|"yes"| prep
  cont -->|"no"| done
  click prep "/diagrams/hiv-prep"
```
