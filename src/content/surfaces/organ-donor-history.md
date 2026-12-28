---
title: 'Organ and tissue donors: the questions'
license: ogl-3.0
diagram:
  summary: 'To keep infections from the person who receives.'
  topic: Infections
  anamnesis: How to take a history
  status: draft
  drafted: 2026-12-28
  conditions: [{ name: 'Tissue donors' }, { name: 'Donor selection' }]
  specialties: [Surgery, Infectious diseases, Emergency medicine]
  systems: [Whole body]
  stages: [Screening, Prevention]
  patients: [Adults]
  boxes:
    live: [ukhsa-donor-2024/fam]
    close: [ukhsa-donor-2024/fam]
    med_: [ukhsa-donor-2024/med]
    blood: [ukhsa-donor-2024/med]
    beh_: [ukhsa-donor-2024/beh]
    tra_: [ukhsa-donor-2024/tra]
    tse_: [ukhsa-donor-2024/tse]
    you: none
    risk_: none
    team: none
    std: none
columns:
  - kind: text
    id: tx
    title: Diagram
    items:
      - { id: body, body: true, title: 'Organ and tissue donors: the questions' }
  - { kind: evidence, id: ev, title: Recommendations }
links: []
---

```mermaid
flowchart TD
  live{"Living<br/>donor?"} -->|yes| you["Ask alone, in<br/>confidence"]
  live -->|no| close["Ask the partner or closest relative,<br/>and the family doctor"]
  you --> med_["Infections, cancer, weak defences,<br/>recent medicines, vaccinations?"]
  close --> med_
  med_ --> blood["Ever blood, a graft,<br/>much fluid by drip?"]
  blood --> beh_["Drugs by needle, tattoo, piercing,<br/>new sex partners?"]
  beh_ --> tra_["Lived or travelled abroad?<br/>Bitten by an animal?"]
  tra_ --> tse_["Dementia that came fast, or a<br/>prion disease in the family?"]
  tse_ --> risk_{"Any<br/>risk?"}
  risk_ -->|yes| team["More tests; the transplant team<br/>weighs risk and need"]
  risk_ -->|no| std["Usual blood tests<br/>of every donor"]
```

Point at a box to see the recommendation behind it.

The wording, asking a living donor alone, and the last step are general knowledge.
