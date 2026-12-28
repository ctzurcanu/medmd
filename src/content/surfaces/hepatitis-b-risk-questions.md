---
title: 'Hepatitis B: who could have it?'
license: cdc-public-domain
diagram:
  summary: 'Where from, with whom, and is there a vaccination?'
  topic: Infections
  anamnesis: "Habits, home, work and travel"
  status: draft
  drafted: 2026-12-28
  conditions: [{ name: 'Hepatitis B' }]
  specialties: [General practice, Infectious diseases, Gastroenterology]
  systems: [Digestive system]
  stages: [Screening]
  patients: [Adults]
  boxes:
    vac: [cdc-hbv-testing-2026/once]
    born_: [cdc-hbv-testing-2026/born]
    home_: [cdc-hbv-testing-2026/home]
    risk_: [cdc-hbv-testing-2026/risk]
    preg_: [cdc-hbv-testing-2026/preg]
    test_: [cdc-hbv-testing-2026/once]
    again: [cdc-hbv-testing-2026/rep]
    start: none
    prot: none
    fine: none
    care: none
columns:
  - kind: text
    id: tx
    title: Diagram
    items:
      - { id: body, body: true, title: 'Hepatitis B: who could have it?' }
  - { kind: evidence, id: ev, title: Recommendations }
  - kind: anatomy
    id: an
    title: Anatomy
    items:
      - { id: liver, label: Liver, latin: 'hepar', select: ['ZA:Liver'], view: front }
links:
  - { from: 'box:test_', to: liver, type: shown-on-body }
---

```mermaid
flowchart TD
  start["Nobody has asked<br/>you before?"] --> born_{"Born, or parents born, where<br/>hepatitis B is common?"}
  born_ -->|yes| test_["Three blood tests"]
  born_ -->|no| home_{"Someone at home or a<br/>partner with hepatitis B?"}
  home_ -->|yes| test_
  home_ -->|no| risk_{"Injected drugs, HIV, hepatitis C, many<br/>partners, prison, dialysis?"}
  risk_ -->|yes| test_
  risk_ -->|no| preg_{"Pregnant?"}
  preg_ -->|yes| test_
  preg_ -->|no| vac["Never tested as an adult:<br/>once is enough"]
  vac --> test_
  test_ --> prot{"Protected?"}
  prot -->|no| again["Vaccinate; test again<br/>while the risk lasts"]
  prot -->|yes| fine["Nothing<br/>more"]
  prot -->|infected| care["Liver care; test<br/>the household"]
  click care "/diagrams/hepatitis-b-treatment"
```

Point at a box to see the recommendation behind it.

For the United States. The vaccination, liver care and testing the household are general knowledge.
