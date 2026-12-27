---
title: 'Contact with mpox'
license: ogl-3.0
diagram:
  summary: 'Level of contact decides vaccine and advice.'
  topic: Infections
  status: draft
  drafted: 2026-12-27
  conditions: [{ name: 'Mpox' }]
  specialties: [Infectious diseases, Sexual health, Public health]
  systems: [Skin, Immune system]
  stages: [Prevention]
  patients: [Adults, Children]
  boxes:
    start: none
    lev: [ukhsa-mpox-2025/hi, ukhsa-mpox-2025/med, ukhsa-mpox-2025/low]
    vac: [ukhsa-mpox-2025/vac]
    med: [ukhsa-mpox-2025/vmed]
    low: [ukhsa-mpox-2025/low]
    adv: [ukhsa-mpox-2025/adv]
    sym: [ukhsa-mpox-2025/sym]
    test: [ukhsa-mpox-2025/sym]
columns:
  - kind: text
    id: tx
    title: Diagram
    items:
      - { id: body, body: true, title: 'Contact with mpox' }
  - { kind: evidence, id: ev, title: Recommendations }
links: []
---

```mermaid
flowchart TD
  start["Contact with<br/>someone with mpox"] --> lev{"Kind of contact?"}
  lev -->|skin, sexual,<br/>household| vac["Vaccine within 4 days,<br/>up to 14 at high risk"]
  lev -->|face to face<br/>or brief touch| med["Vaccine only in<br/>special cases"]
  lev -->|protected or<br/>distant| low["No follow-up"]
  vac --> adv["21 days: watch for symptoms,<br/>no sexual or skin contact"]
  med --> adv
  adv --> sym{"Symptoms?"}
  sym -->|yes| test["Assess"]
```

Point at a box to see the recommendation behind it.

High risk here means immunosuppressed or pregnant people and children under 5.
