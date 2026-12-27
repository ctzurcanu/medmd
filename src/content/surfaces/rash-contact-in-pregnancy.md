---
title: 'Contact with a rash in pregnancy'
license: ogl-3.0
diagram:
  summary: 'Blood tests after being near someone with a rash.'
  topic: Pregnancy and newborn
  status: draft
  drafted: 2026-12-27
  conditions: [{ name: 'Rubella' }, { name: 'Parvovirus B19' }, { name: 'Measles' }, { name: 'Chickenpox' }]
  specialties: [Obstetrics, Infectious diseases]
  systems: [Reproductive system, Immune system]
  stages: [Diagnosis]
  patients: [Pregnant women]
  boxes:
    start: [ukhsa-rash-pregnancy-2024/asap]
    kind: [ukhsa-rash-pregnancy-2024/asap]
    chk: [ukhsa-rash-pregnancy-2024/chk]
    test: [ukhsa-rash-pregnancy-2024/rub, ukhsa-rash-pregnancy-2024/par]
    res: [ukhsa-rash-pregnancy-2024/par, ukhsa-rash-pregnancy-2024/rub]
    past: [ukhsa-rash-pregnancy-2024/par, ukhsa-rash-pregnancy-2024/rub]
    neg: [ukhsa-rash-pregnancy-2024/par, ukhsa-rash-pregnancy-2024/rub]
    igm: [ukhsa-rash-pregnancy-2024/igm]
columns:
  - kind: text
    id: tx
    title: Diagram
    items:
      - { id: body, body: true, title: 'Contact with a rash in pregnancy' }
  - { kind: evidence, id: ev, title: Recommendations }
links: []
---

```mermaid
flowchart TD
  start["Pregnant and in contact<br/>with a rash"] --> kind{"Which rash?"}
  kind -->|chickenpox or measles| chk["Follow the advice on<br/>prophylaxis"]
  kind -->|other or unknown| test["Blood for parvovirus B19, and<br/>rubella unless known immune"]
  test --> res{"Result?"}
  res -->|IgG only| past["Past infection:<br/>reassure"]
  res -->|both negative| neg["Susceptible: repeat after<br/>one month"]
  res -->|IgM positive| igm["Repeat at once; manage as<br/>suspected infection"]
```

Point at a box to see the recommendation behind it.

See [contact with chickenpox](../chickenpox-contact/) and [contact with measles](../measles-contact/). Two documented MMR doses are enough proof for rubella.
