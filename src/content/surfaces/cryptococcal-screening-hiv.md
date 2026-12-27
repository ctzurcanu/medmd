---
title: "Cryptococcal disease with HIV: screening"
license: cc-by-nc-sa-3.0-igo
diagram:
  summary: "Who has an antigen test, and preventive or early fluconazole."
  topic: Infections
  status: draft
  drafted: 2026-12-27
  conditions: [{ name: Cryptococcosis }, { name: HIV infections }]
  specialties: [Infectious diseases]
  systems: [Nervous system, Immune system]
  stages: [Screening, Prevention]
  patients: [Adults, Adolescents, Children]
  boxes:
    start: none
    sym: [who-ahd-2025/lp]
    lp: none
    cd4: [who-ahd-2025/crag, who-ahd-2025/prophylaxis]
    none: [who-ahd-2025/crag]
    crag: [who-ahd-2025/crag]
    early: [who-ahd-2025/crag]
    prev: [who-ahd-2025/prophylaxis]
    art: [who-ahd-2025/art-rapid]
columns:
  - kind: text
    id: tx
    title: Diagram
    items:
      - { id: body, body: true, title: "Cryptococcal disease with HIV: screening" }
  - { kind: evidence, id: ev, title: Recommendations }
  - kind: anatomy
    id: an
    title: Anatomy
    items:
      - { id: meninges, label: "Meninges", latin: "meninges", select: ["ZA:collection:Meninges"], view: side }
links:
  - { from: 'box:sym', to: meninges, type: shown-on-body }
---

```mermaid
flowchart TD
  start["Advanced HIV disease"]
  sym{"Signs of meningitis?"}
  lp(["Cryptococcal meningitis with HIV"])
  cd4{"CD4 under 100 (consider under 200)?"}
  none(["No screening needed"])
  crag{"Blood antigen test positive?"}
  early(["Early fluconazole"])
  prev(["No test available: preventive fluconazole"])
  art(["Start antiretrovirals"])
  start --> sym
  sym -->|"yes"| lp
  sym -->|"no"| cd4
  cd4 -->|"no"| none
  cd4 -->|"yes"| crag
  crag -->|"yes"| early
  crag -->|"no"| art
  crag -->|"no test"| prev
  click lp "/diagrams/cryptococcal-meningitis-hiv"
```
