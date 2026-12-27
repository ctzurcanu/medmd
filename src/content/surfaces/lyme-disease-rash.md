---
title: 'Lyme disease: the spreading rash'
license: cdc-public-domain
diagram:
  summary: 'Treat on sight; blood tests come too early.'
  topic: Infections
  status: draft
  drafted: 2026-12-27
  conditions: [{ name: 'Lyme disease' }]
  specialties: [Infectious diseases, General practice, Dermatology]
  systems: [Skin]
  stages: [Diagnosis, Treatment]
  patients: [Adults, Children]
  boxes:
    start: [cdc-lyme-em-2026/now]
    tick: [cdc-lyme-em-2026/now]
    other: none
    can: [cdc-lyme-em-2026/dox, cdc-lyme-em-2026/amo, cdc-lyme-em-2026/cef]
    rx: [cdc-lyme-em-2026/dox, cdc-lyme-em-2026/amo, cdc-lyme-em-2026/cef, cdc-lyme-em-2026/sho]
    azi: [cdc-lyme-em-2026/azi]
columns:
  - kind: text
    id: tx
    title: Diagram
    items:
      - { id: body, body: true, title: 'Lyme disease: the spreading rash' }
  - { kind: evidence, id: ev, title: Recommendations }
links: []
---

```mermaid
flowchart TD
  start["Spreading rash that looks<br/>like erythema migrans"] --> tick{"Ticks possible<br/>in the area?"}
  tick -->|no| other["Look for<br/>another cause"]
  tick -->|yes, no blood<br/>test needed| can{"Can take doxycycline, amoxicillin<br/>or cefuroxime?"}
  can -->|yes| rx["Doxycycline 10–14 days, or one<br/>of the others 14 days"]
  can -->|no| azi["Azithromycin,<br/>with close follow-up"]
```

Point at a box to see the recommendation behind it.

Age, pregnancy, allergy and other illnesses decide between the three. Doses for children are in the recommendations.
