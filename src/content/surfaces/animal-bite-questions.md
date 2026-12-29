---
title: 'Bitten or scratched by an animal: what to ask'
license: cdc-public-domain
diagram:
  summary: 'Which animal, where, and why did it bite?'
  topic: Infections
  anamnesis: "Habits, home, work and travel"
  status: draft
  drafted: 2026-12-29
  conditions: [{ name: 'Bites and stings' }, { name: 'Rabies' }]
  specialties: [Emergency medicine, General practice, Infectious diseases]
  systems: [Nervous system, Skin]
  stages: [Diagnosis]
  patients: [Adults, Children]
  boxes:
    wash: [cdc-rabies-screen-2026/pep]
    bat_: [cdc-rabies-screen-2026/bat]
    which: [cdc-rabies-screen-2026/animal]
    where_: [cdc-rabies-screen-2026/where]
    why: [cdc-rabies-screen-2026/behav]
    sev_: [cdc-rabies-screen-2026/sev]
    pep_: [cdc-rabies-screen-2026/pep]
    office: [cdc-rabies-screen-2026/ask]
    any: none
    tet: none
columns:
  - kind: text
    id: tx
    title: Diagram
    items:
      - { id: body, body: true, title: 'Bitten or scratched by an animal: what to ask' }
  - { kind: evidence, id: ev, title: Recommendations }
links: []
---

```mermaid
flowchart TD
  wash["First wash the wound with soap<br/>and water, 15 minutes"] --> bat_{"A bat? Even without<br/>a visible bite"}
  bat_ -->|yes| pep_["Rabies protection: assess at once,<br/>antibodies and vaccine"]
  bat_ -->|no| which["Which animal? Known owner,<br/>vaccinated, can be watched?"]
  which --> where_["In which country<br/>and place?"]
  where_ --> why["Did it bite without reason?<br/>Did it look ill?"]
  why --> sev_["Many bites, head, neck,<br/>or a small child?"]
  sev_ --> any{"Risk, or<br/>unsure?"}
  any -->|yes| office["Ask the health<br/>office today"]
  any -->|no| tet
  office --> pep_
  pep_ --> tet["Last tetanus vaccination?<br/>Weak immunity, no spleen?"]
  click pep_ "/diagrams/rabies-prophylaxis"
  click where_ "/diagrams/travel-fever-history"
```

Point at a box to see the recommendation behind it.

Written for the United States. Fifteen minutes of washing, watching the animal, tetanus and immunity are general knowledge.
