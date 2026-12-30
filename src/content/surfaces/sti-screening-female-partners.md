---
title: "STI prevention for women with female partners"
license: cdc-public-domain
diagram:
  summary: "How to discuss screening and bacterial vaginosis without assuming risk from sexual orientation."
  topic: Sexual health
  status: draft
  drafted: 2026-12-30
  conditions: [{ name: "Sexually transmitted infections" }, { name: "Bacterial vaginosis" }]
  specialties: ["Sexual health", "Infectious diseases"]
  systems: ["Reproductive system"]
  stages: ["Prevention", "Screening"]
  patients: ["Women"]
  boxes:
    history: [cdc-wsw-2021/history]
    screen: [cdc-wsw-2021/history]
    cervix: [cdc-wsw-2021/cervical]
    well: [cdc-wsw-2021/bv]
    noScreen: [cdc-wsw-2021/bv]
    advice: [cdc-wsw-2021/bv]
columns:
  - kind: text
    id: tx
    title: Diagram
    items:
      - { id: body, body: true, title: "STI prevention for women with female partners" }
  - { kind: evidence, id: ev, title: Recommendations }
links: []
---

```mermaid
flowchart TD
  history["Ask about current and past exposures"]
  screen["Offer indicated STI tests, including chlamydia screening"]
  cervix["Keep routine cervical screening up to date"]
  well{"No vaginal symptoms?"}
  noScreen["Skip routine bacterial vaginosis screening"]
  advice["Discuss symptoms, barrier use and cleaning any shared sex toys"]
  history --> screen
  history --> cervix
  screen --> well
  cervix --> well
  well -->|Yes| noScreen
  noScreen --> advice
```

Ask about relevant exposures with current and past partners. Offer age- and risk-appropriate screening regardless of partner gender. Routine testing for bacterial vaginosis is unnecessary in people without symptoms.
