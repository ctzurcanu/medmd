---
title: 'After possible HIV exposure (southern Africa)'
license: cc-by-4.0
diagram:
  summary: 'Who needs post-exposure prophylaxis, with what and how to follow up.'
  topic: Sexual health
  status: draft
  drafted: 2026-12-27
  conditions: [{ name: 'HIV exposure' }]
  specialties: [Infectious diseases, Emergency medicine, General practice]
  systems: [Immune system]
  stages: [Prevention]
  patients: [Adults, Adolescents]
  boxes:
    start: [sahcs-pep-2023/dose1, sahcs-pep-2023/now, sahcs-pep-2023/test]
    risk: [sahcs-pep-2023/not]
    no: [sahcs-pep-2023/not]
    time: [sahcs-pep-2023/now]
    late: [sahcs-pep-2023/fu]
    src: [sahcs-pep-2023/unk, sahcs-pep-2023/supp]
    sup: [sahcs-pep-2023/supp]
    tld: [sahcs-pep-2023/tld, sahcs-pep-2023/28]
    other: [sahcs-pep-2023/other]
    fu: [sahcs-pep-2023/fu]
    pos: [sahcs-pep-2023/pos]
    art: [sahcs-pep-2023/pos]
    prep: [sahcs-pep-2023/prep]
columns:
  - kind: text
    id: tx
    title: Diagram
    items:
      - { id: body, body: true, title: 'After possible HIV exposure (southern Africa)' }
  - { kind: evidence, id: ev, title: Recommendations }
links: []
---

```mermaid
flowchart TD
  start["Possible exposure: first dose at once,<br/>then assess and test"] --> risk{"Infectious fluid on broken skin<br/>or mucosa, sex, or needle?"}
  risk -->|no| no["No prophylaxis"]
  risk -->|yes| time{"Within 72 hours?"}
  time -->|no| late["Test and<br/>follow up"]
  time -->|yes| src{"Source has a recent<br/>undetectable viral load?"}
  src -->|yes| sup["Usually not needed, unless<br/>through the skin"]
  src -->|no or unknown| tld["Tenofovir, lamivudine and<br/>dolutegravir for 28 days"]
  tld --> other["Think of hepatitis B, other<br/>infections and pregnancy"]
  other --> fu["HIV test at 6 weeks<br/>and 3 months"]
  fu --> pos{"Positive?"}
  pos -->|yes| art["Link to<br/>HIV treatment"]
  pos -->|no| prep["Repeated exposure: consider<br/>pre-exposure prophylaxis"]
```

Point at a box to see the recommendation behind it.

Not for transmission from mother to child. For children below 10 years or 30 kg, doses differ.
