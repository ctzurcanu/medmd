---
title: 'Chagas, leishmaniasis and paracoccidioidomycosis with HIV'
license: cc-by-nc-sa-4.0
diagram:
  summary: 'Three infections of Latin America that flare up.'
  topic: Infections
  status: draft
  drafted: 2026-12-27
  conditions: [{ name: 'Chagas disease' }, { name: 'Visceral leishmaniasis' }, { name: 'Paracoccidioidomycosis' }]
  specialties: [Infectious diseases]
  systems: [Immune system]
  stages: [Treatment]
  patients: [Adults]
  boxes:
    start: [br-aids/b]
    which: [br-aids/f, br-aids/g, br-aids/h]
    cha: [br-aids/f]
    lei: [br-aids/h]
    sev: [br-aids/g]
    amp: [br-aids/g]
    itr: [br-aids/g]
    wk: [br-aids/h]
columns:
  - kind: text
    id: tx
    title: Diagram
    items:
      - { id: body, body: true, title: 'Chagas, leishmaniasis and paracoccidioidomycosis with HIV' }
  - { kind: evidence, id: ev, title: Recommendations }
links: []
---

```mermaid
flowchart TD
  start["Advanced HIV and lived in an<br/>area with these infections"] --> which{"Proven<br/>infection?"}
  which -->|Chagas, flaring up| cha["Benznidazole<br/>60 days"]
  which -->|visceral leishmaniasis| lei["Liposomal amphotericin<br/>5 days"]
  lei --> wk["Then weekly for<br/>up to 5 weeks"]
  which -->|paracoccidioidomycosis| sev{"Severe?"}
  sev -->|yes| amp["Amphotericin<br/>2–4 weeks"]
  sev -->|no| itr["Itraconazole<br/>9–18 months"]
  amp --> itr
```

Point at a box to see the recommendation behind it.

HIV treatment is needed as well: see [starting HIV treatment](../hiv-starting-treatment/).
